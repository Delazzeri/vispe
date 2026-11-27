"use client";

import { ImageUp, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { IconAction, IconUpload } from "./icon-action";

type Props = {
  /** URL da capa em inglês (guardada em en.coverUrl); vazia usa a capa em português. */
  url: string;
  uploading: boolean;
  onUpload: (file: File) => void;
  onRemove: () => void;
  /** Proporção da prévia, a mesma da capa em português (ex.: "aspect-video"). */
  previewClassName: string;
  /** Formatos e tamanho, como no campo da capa em português. */
  hint: string;
};

/** Segunda capa dos editores (artigos, materiais e estudos de caso): a versão que aparece em /en. */
export function EnglishCoverField({ url, uploading, onUpload, onRemove, previewClassName, hint }: Props) {
  return (
    <div className="space-y-3 border-t border-border pt-4">
      <div>
        <p className="text-sm font-semibold text-fg">Capa em inglês</p>
        <p className="mt-1 text-xs text-fg-muted">
          Aparece no site em inglês. Vazia, o inglês usa a capa em português. A descrição (alt) em inglês fica na aba English. Salva junto com a
          versão em inglês.
        </p>
      </div>
      {url && (
        // eslint-disable-next-line @next/next/no-img-element -- prévia de imagem do Storage
        <img src={url} alt="" className={cn("w-full rounded-xl object-cover", previewClassName)} />
      )}
      <div className="flex gap-1">
        <IconUpload
          label={url ? "Trocar capa em inglês" : "Enviar capa em inglês"}
          icon={ImageUp}
          accept="image/jpeg,image/png,image/webp"
          busy={uploading}
          onFile={onUpload}
        />
        {url && <IconAction label="Remover capa em inglês" icon={Trash2} tone="danger" onClick={onRemove} />}
      </div>
      <p className="text-xs text-fg-muted">{hint}</p>
    </div>
  );
}
