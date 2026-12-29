import { sourceLabels } from "@/data/projects";
import type { Source } from "@/data/types";

const styles: Record<Source, string> = {
  brief: "border-border text-muted-foreground",
  doc: "border-primary/50 text-primary",
  proposed: "border-dashed border-foreground/50 text-foreground",
  missing: "border-destructive/60 border-dashed text-destructive",
  roleplay: "border-foreground bg-foreground text-background",
};

export function SourceTag({ source }: { source: Source }) {
  const { label, hint } = sourceLabels[source];
  return (
    <span
      title={hint}
      className={`inline-block border px-2 py-0.5 text-[0.65rem] font-normal tracking-wide whitespace-nowrap ${styles[source]}`}
    >
      {label}
    </span>
  );
}

export function SourceLegend() {
  return (
    <dl className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted-foreground">
      {(["brief", "doc", "proposed", "missing", "roleplay"] as const).map((source) => (
        <div key={source} className="flex items-center gap-2">
          <dt>
            <SourceTag source={source} />
          </dt>
          <dd>{sourceLabels[source].hint}</dd>
        </div>
      ))}
    </dl>
  );
}
