import type { Project } from "@/data/types";
import { pageImage } from "@/lib/assets";

/** First page of the real document, or a clearly labelled empty sheet. */
export function ProjectCover({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.pages === 0) {
    return (
      <div className="flex aspect-[210/297] w-full flex-col items-center justify-center border border-dashed border-foreground/40 p-4 text-center">
        <span className="font-serif text-2xl italic">{project.code}</span>
        <span className="eyebrow mt-2 text-muted-foreground">Chờ tài liệu</span>
      </div>
    );
  }
  return (
    <div className="aspect-[210/297] w-full overflow-hidden border bg-card shadow-sm">
      <img
        src={pageImage(project.slug, 1)}
        alt={`Trang đầu tài liệu: ${project.title}`}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        width={860}
        height={1216}
        className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
      />
    </div>
  );
}
