import { LinkedWidgets } from "@/components/showcase/widgets/linked";
import { linkedModelBySlug } from "@/components/showcase/widgets/models";
import { hasInteractiveVersion, Widget } from "@/components/showcase/widgets/widgets";
import { useFinWall, type FinWidget } from "@/content/fin-wall";
import { useSite } from "@/content/site";
import { cn } from "@/lib/cn";

/** Widgets largos que cabem no celular sem passar de 2 linhas (com o zoom de 70%). */
const maxWideOnMobile = 2;

/**
 * Ids dos widgets escondidos no celular: além dos pequenos, ficam no máximo
 * `maxWideOnMobile` largos, priorizando os interativos e depois a ordem do card.
 */
function hiddenOnMobile(widgets: readonly FinWidget[]) {
  const wide = widgets.filter((widget) => widget.size !== "s");
  const kept = [...wide.filter(hasInteractiveVersion), ...wide.filter((widget) => !hasInteractiveVersion(widget))].slice(
    0,
    maxWideOnMobile,
  );
  return new Set(wide.filter((widget) => !kept.includes(widget)).map((widget) => widget.id));
}

/**
 * Widgets ilustrativos do Fin 24/7 de um serviço (site.services[].finWidgets), em
 * preto sólido: no card da home e na página do serviço. Os decorativos ficam fora
 * da árvore de acessibilidade; os interativos não.
 */
/**
 * extra: ids de outros widgets da parede (decorativos) depois dos do serviço.
 * grid: do md para cima, grade de 6 colunas com as bordas alinhadas (.widget-grid em
 * globals.css); no celular continua a fileira solta.
 */
export function ServiceWidgets({
  slug,
  extra = [],
  grid = false,
  className,
}: {
  slug: string;
  extra?: readonly string[];
  grid?: boolean;
  className?: string;
}) {
  const site = useSite();
  const finWall = useFinWall();
  const service = site.services.find((item) => item.slug === slug);
  if (!service) return null;
  const widgets = service.finWidgets.flatMap((widgetId) => finWall.filter((w) => w.id === widgetId));
  const hidden = hiddenOnMobile(widgets);
  const modelId = linkedModelBySlug[service.slug];
  const extraWidgets = extra.flatMap((widgetId) => finWall.filter((w) => w.id === widgetId));

  return (
    // No celular, zoom (que também encolhe o espaço ocupado, ao contrário de scale)
    // deixa os widgets menores e cabendo em até 2 linhas; os largos crescem até
    // completar a linha (.widget-row em globals.css).
    <div
      className={cn(
        "widget-row flex flex-wrap gap-3 max-md:[zoom:0.7]",
        grid && "widget-grid md:mx-auto md:grid md:max-w-xl md:grid-flow-row-dense md:grid-cols-6",
        className,
      )}
    >
      {modelId ? (
        // Card com cálculo: os widgets "controle" recalculam os demais.
        <LinkedWidgets
          modelId={modelId}
          widgets={widgets}
          hiddenOnMobile={[...hidden]}
          labels={{ adjust: site.ui.widgetAdjust, cycle: site.ui.widgetCycle }}
        />
      ) : (
        widgets.map((widget) => {
          const interactive = hasInteractiveVersion(widget);
          return (
            <div
              key={widget.id}
              aria-hidden={!interactive || undefined}
              className={cn("contents", hidden.has(widget.id) && "max-md:hidden")}
            >
              <Widget widget={widget} solid interactive={interactive} />
            </div>
          );
        })
      )}
      {extraWidgets.map((widget) => (
        <div key={widget.id} aria-hidden className="contents max-md:hidden">
          <Widget widget={widget} solid />
        </div>
      ))}
    </div>
  );
}
