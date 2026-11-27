"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Maximize, Minimize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useSite } from "@/content/site";
import { format } from "@/content/types";
import { cn } from "@/lib/cn";

// Só o pedaço da IFrame Player API do YouTube que usamos.
type YouTubePlayer = {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  mute(): void;
  unMute(): void;
  getCurrentTime(): number;
  getDuration(): number;
  getPlayerState(): number;
  getIframe(): HTMLIFrameElement;
  destroy(): void;
};

type YouTubeApi = {
  Player: new (
    element: HTMLElement,
    options: {
      host: string;
      videoId: string;
      width: string;
      height: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady: (event: { target: YouTubePlayer }) => void;
        onStateChange: (event: { data: number; target: YouTubePlayer }) => void;
      };
    },
  ) => YouTubePlayer;
};

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

// Estados do player (YT.PlayerState).
const ENDED = 0;
const PLAYING = 1;
const PAUSED = 2;
const BUFFERING = 3;

// Ao começar a tocar, o YouTube mostra um ícone de pausa no centro por alguns
// segundos (controls=0 não tira); o nosso fica por cima até ele sumir.
const YOUTUBE_ICON_MS = 4200;

let apiPromise: Promise<YouTubeApi> | undefined;

/** Carrega a API do YouTube uma vez, só quando alguém dá play. */
function loadYouTubeApi(): Promise<YouTubeApi> {
  apiPromise ??= new Promise<YouTubeApi>((resolve, reject) => {
    if (window.YT?.Player) return resolve(window.YT);
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (window.YT) resolve(window.YT);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      apiPromise = undefined;
      reject(new Error("YouTube API indisponível"));
    };
    document.head.append(script);
  });
  return apiPromise;
}

/**
 * blocked: o navegador recusou começar o vídeo sozinho (comum no celular: iPhone,
 * Android em economia de bateria). A capa sai e o toque vai direto para o play do YouTube.
 */
type Phase = "idle" | "loading" | "playing" | "paused" | "ended" | "blocked";

/** Tempo para o vídeo começar (já com a tentativa muda) antes de passar o toque para o player. */
const BLOCKED_AFTER_MS = 4000;

type VideoEmbedProps = {
  youtubeId: string;
  title: string;
  /** Capa local com largura no nome (ex.: "/media/video/x-1280.webp"): o primeiro quadro do vídeo, para a troca para o player não "pular". */
  poster: string;
  /** Começa sozinho, sem som, quando aparece na tela (não com movimento reduzido). */
  autoplay?: boolean;
  className?: string;
};

/**
 * Vídeo do YouTube (não listado) com cara de vídeo do próprio site: capa local
 * até o clique, player carregado só então e controles nossos (play/pausa,
 * andamento, som, tela cheia). O iframe fica mais alto que a moldura e sem
 * eventos de ponteiro, então título, logo e sugestões do YouTube ficam fora da
 * área visível; ao pausar, um véu desfocado cobre o quadro.
 *
 * Com `autoplay`: toca mudo quando metade dele está na tela e pausa ao sair,
 * até a pessoa interagir; "Ativar som" fica no canto enquanto está mudo.
 */
export function VideoEmbed({ youtubeId, title, poster, autoplay = false, className }: VideoEmbedProps) {
  const { ui } = useSite();
  const labels = ui.video;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  /** O player só aceita comandos (play, pausa, som…) depois do onReady. */
  const readyRef = useRef(false);
  /** Metade do vídeo está na tela (autoplay). */
  const visibleRef = useRef(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [bezel, setBezel] = useState(false);
  const bezelTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reduceMotion = useReducedMotion();
  /** Player criado pelo autoplay: nasce mudo. */
  const startMuted = useRef(false);
  /** A pessoa já mexeu no vídeo: o autoplay deixa de pausar/retomar sozinho. */
  const engaged = useRef(false);
  /** Espelho de `engaged` para a renderização (rótulos e botão de som). */
  const [interacted, setInteracted] = useState(false);

  function engage() {
    engaged.current = true;
    setInteracted(true);
  }

  // Cria o player depois do primeiro clique (ou quando o autoplay pede).
  useEffect(() => {
    if (phase !== "loading" || playerRef.current) return;
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let fallback: ReturnType<typeof setTimeout> | undefined;
    let blockedCheck: ReturnType<typeof setTimeout> | undefined;
    loadYouTubeApi()
      .then((api) => {
        if (cancelled) return;
        // O YouTube troca o elemento pelo iframe: usa um filho criado aqui, não um nó do React.
        const target = document.createElement("div");
        host.replaceChildren(target);
        playerRef.current = new api.Player(target, {
          host: "https://www.youtube-nocookie.com",
          videoId: youtubeId,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            rel: 0,
            playsinline: 1,
            cc_load_policy: 0,
            mute: startMuted.current ? 1 : 0,
            origin: window.location.origin,
          },
          events: {
            onReady: ({ target: player }) => {
              readyRef.current = true;
              const iframe = player.getIframe();
              iframe.title = title;
              iframe.tabIndex = -1;
              // Começa pelo autoplay (playVideo aqui faz o YouTube mostrar o ícone de pausa).
              // Navegador que bloqueia som sem gesto no iframe (iOS): começa mudo.
              fallback = setTimeout(() => {
                const state = player.getPlayerState();
                if (state !== PLAYING && state !== BUFFERING) {
                  player.mute();
                  setMuted(true);
                  player.playVideo();
                }
              }, 1500);
              // Nem mudo começou (celular bloqueando reprodução sem toque no próprio player):
              // a capa sai e o próximo toque cai no play do YouTube, que o navegador sempre aceita.
              blockedCheck = setTimeout(() => {
                const state = player.getPlayerState();
                if (state !== PLAYING && state !== BUFFERING) setPhase((current) => (current === "loading" ? "blocked" : current));
              }, BLOCKED_AFTER_MS);
            },
            onStateChange: ({ data }) => {
              if (data === PLAYING) {
                // Autoplay que começou depois de o vídeo sair da tela: pausa de novo.
                if (startMuted.current && !engaged.current && !visibleRef.current) {
                  playerRef.current?.pauseVideo();
                  return;
                }
                setPhase("playing");
                setBezel(true);
                clearTimeout(bezelTimer.current);
                bezelTimer.current = setTimeout(() => setBezel(false), YOUTUBE_ICON_MS);
              }
              else if (data === PAUSED) setPhase("paused");
              else if (data === ENDED) {
                setPhase("ended");
                setProgress(0);
              }
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) setPhase("idle");
      });
    return () => {
      cancelled = true;
      clearTimeout(fallback);
      clearTimeout(blockedCheck);
    };
  }, [phase, youtubeId, title]);

  // Desmontou: libera o player.
  useEffect(
    () => () => {
      clearTimeout(bezelTimer.current);
      if (readyRef.current) playerRef.current?.destroy();
      playerRef.current = null;
      readyRef.current = false;
    },
    [],
  );

  // Barra de andamento enquanto toca.
  useEffect(() => {
    if (phase !== "playing") return;
    const timer = setInterval(() => {
      const player = playerRef.current;
      const duration = player?.getDuration() ?? 0;
      if (player && duration > 0) setProgress(player.getCurrentTime() / duration);
    }, 250);
    return () => clearInterval(timer);
  }, [phase]);

  // Autoplay mudo: toca com metade na tela, pausa ao sair (até a pessoa interagir).
  useEffect(() => {
    if (!autoplay || reduceMotion) return;
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (engaged.current) return;
        const player = readyRef.current ? playerRef.current : null;
        if (!entry.isIntersecting) player?.pauseVideo();
        else if (player) player.playVideo();
        // Player criado mas ainda carregando: o autoplay dele cuida de começar.
        else if (!playerRef.current) {
          startMuted.current = true;
          setMuted(true);
          setPhase((current) => (current === "idle" ? "loading" : current));
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [autoplay, reduceMotion]);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === wrapperRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  /** O player, só se já está pronto para receber comandos. */
  function readyPlayer() {
    return readyRef.current ? playerRef.current : null;
  }

  function start() {
    engage();
    if (!playerRef.current) {
      setPhase("loading");
      return;
    }
    const player = readyPlayer();
    if (!player) return;
    if (phase === "ended") player.seekTo(0, true);
    player.playVideo();
  }

  function toggle() {
    engage();
    if (phase === "playing") readyPlayer()?.pauseVideo();
    else start();
  }

  function toggleMute() {
    const player = readyPlayer();
    if (!player) return;
    engage();
    if (muted) player.unMute();
    else player.mute();
    setMuted(!muted);
  }

  function seek(value: number) {
    const player = readyPlayer();
    const duration = player?.getDuration() ?? 0;
    if (!player || duration <= 0) return;
    engage();
    player.seekTo(value * duration, true);
    setProgress(value);
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void wrapperRef.current?.requestFullscreen();
  }

  /** Clique no vídeo: no autoplay mudo, liga o som; depois, pausa/continua. */
  function onSurface() {
    if (muted && !engaged.current) toggleMute();
    else toggle();
  }

  const active = phase === "playing" || phase === "paused";
  const unmuteFirst = muted && !interacted;
  const pill =
    "flex items-center gap-2 rounded-full bg-ink/80 font-semibold text-paper ring-1 ring-paper/20 backdrop-blur-sm transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand";
  // Bloqueado: sem capa, para o toque chegar ao play do próprio YouTube.
  const showPoster = !active && phase !== "blocked";
  const iconButton =
    "flex h-9 w-9 items-center justify-center rounded-full text-paper transition-colors hover:bg-paper/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand";

  return (
    <div
      ref={wrapperRef}
      className={cn(
        "group relative overflow-hidden bg-ink",
        fullscreen ? "flex items-center justify-center" : "rounded-3xl",
        className,
      )}
    >
      <div className={cn("relative aspect-video w-full overflow-hidden", fullscreen && "w-[min(100vw,177.78vh)]")}>
        {phase !== "idle" && (
          // Iframe com o dobro da altura, centrado: o vídeo ocupa só a faixa visível.
          <div
            ref={hostRef}
            aria-hidden={phase !== "blocked"}
            className={cn(
              "absolute inset-x-0 -top-1/2 h-[200%] [&>iframe]:h-full [&>iframe]:w-full",
              // Só recebe toques quando o navegador bloqueou o início: aí o play do YouTube resolve.
              phase === "blocked" ? "pointer-events-auto" : "pointer-events-none",
            )}
          />
        )}

        {active && (
          <button
            type="button"
            onClick={onSurface}
            aria-label={unmuteFirst ? labels.unmute : phase === "playing" ? labels.pause : labels.resume}
            className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none"
          />
        )}

        {/* Centro nos primeiros segundos (cobre o ícone do YouTube): "Ativar som" se está mudo. */}
        {muted ? (
          <button
            type="button"
            onClick={toggleMute}
            tabIndex={phase === "playing" && bezel ? 0 : -1}
            aria-hidden={!(phase === "playing" && bezel)}
            className={cn(
              pill,
              "absolute top-1/2 left-1/2 z-20 h-16 -translate-x-1/2 -translate-y-1/2 px-6 text-sm transition-opacity duration-300 md:text-base",
              phase === "playing" && bezel ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <VolumeX className="h-5 w-5" aria-hidden />
            {labels.enableSound}
          </button>
        ) : (
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute top-1/2 left-1/2 z-10 flex h-18 w-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink/80 text-paper ring-1 ring-paper/20 backdrop-blur-sm transition-opacity duration-300",
              phase === "playing" && bezel ? "opacity-100" : "opacity-0",
            )}
          >
            <Pause className="h-6 w-6" aria-hidden fill="currentColor" />
          </span>
        )}

        {/* Depois, "Ativar som" fica no canto enquanto o vídeo está mudo. */}
        {active && muted && !(phase === "playing" && bezel) && (
          <button type="button" onClick={toggleMute} className={cn(pill, "absolute top-3 left-3 z-30 h-10 px-4 text-xs md:top-4 md:left-4 md:text-sm")}>
            <VolumeX className="h-4 w-4" aria-hidden />
            {labels.enableSound}
          </button>
        )}

        {phase === "paused" && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-ink/45 backdrop-blur-md">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-paper/15 ring-1 ring-paper/25">
              <Play className="h-6 w-6 translate-x-0.5 text-paper" aria-hidden fill="currentColor" />
            </span>
          </div>
        )}

        {/* Capa: antes do play, carregando e no fim (esconde a tela final do YouTube). */}
        <button
          type="button"
          onClick={start}
          disabled={phase === "loading"}
          aria-label={format(labels.play, { title })}
          aria-hidden={!showPoster}
          tabIndex={showPoster ? 0 : -1}
          className={cn(
            "absolute inset-0 z-20 cursor-pointer transition-opacity duration-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand focus-visible:ring-inset",
            showPoster ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          <Image src={poster} alt="" fill sizes="(min-width: 1152px) 1104px, 100vw" className="object-cover" />
        </button>

        {active && (
          <div
            className={cn(
              "absolute inset-x-0 bottom-0 z-30 flex items-center gap-2 bg-linear-to-t from-ink/70 to-transparent px-3 pt-8 pb-3 transition-opacity duration-300 md:px-4",
              phase === "paused" ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus-within:opacity-100",
            )}
          >
            <button type="button" onClick={toggle} aria-label={phase === "playing" ? labels.pause : labels.resume} className={iconButton}>
              {phase === "playing" ? (
                <Pause className="h-4 w-4" aria-hidden fill="currentColor" />
              ) : (
                <Play className="h-4 w-4 translate-x-px" aria-hidden fill="currentColor" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1000}
              step={1}
              value={Math.round(progress * 1000)}
              onChange={(event) => seek(Number(event.target.value) / 1000)}
              aria-label={labels.progress}
              className="h-1 min-w-0 flex-1 cursor-pointer accent-brand"
            />
            <button type="button" onClick={toggleMute} aria-label={muted ? labels.unmute : labels.mute} className={iconButton}>
              {muted ? <VolumeX className="h-4 w-4" aria-hidden /> : <Volume2 className="h-4 w-4" aria-hidden />}
            </button>
            {document.fullscreenEnabled && (
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={fullscreen ? labels.exitFullscreen : labels.fullscreen}
                className={iconButton}
              >
                {fullscreen ? <Minimize className="h-4 w-4" aria-hidden /> : <Maximize className="h-4 w-4" aria-hidden />}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
