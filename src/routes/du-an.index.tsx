import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { ProjectCover } from "@/components/site/project-cover";
import { SourceLegend } from "@/components/site/source-tag";
import { categories, projectsIn } from "@/data/projects";
import { pageHead } from "@/data/site";
import type { Category } from "@/data/types";

export const Route = createFileRoute("/du-an/")({
  head: () =>
    pageHead(
      "Dự án — My Digital Portfolio | Trịnh Thị Thùy Linh",
      "Sáu bài tập học phần, hai dự án mở rộng và một dự án bổ sung, kèm tài liệu và minh chứng.",
    ),
  component: ProjectsPage,
});

function CategoryHeading({ category }: { category: Category }) {
  const { letter, name, description } = categories[category];
  return (
    <div className="grid gap-4 md:grid-cols-12 md:items-end">
      <h2 className="flex items-baseline gap-5 text-4xl md:col-span-7 md:text-6xl">
        <span className="text-primary italic in-[.bg-olive]:text-olive-foreground">{letter}.</span>
        {name}
      </h2>
      <p className="text-sm opacity-80 md:col-span-4 md:col-start-9">{description}</p>
    </div>
  );
}

function ProjectsPage() {
  return (
    <>
      <section className="shell pt-12 md:pt-20">
        <p className="eyebrow rise text-muted-foreground">Mục lục công việc</p>
        <h1 className="rise mt-3 text-6xl leading-none md:text-9xl">My Projects</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-12">
          <p className="max-w-xl font-serif text-xl italic md:col-span-6">
            Mỗi dự án có mục tiêu, cách làm, sản phẩm, minh chứng và điều rút ra. Nhãn nhỏ cho biết thông
            tin đến từ đâu.
          </p>
          <div className="md:col-span-5 md:col-start-8">
            <SourceLegend />
          </div>
        </div>
      </section>

      <section id="hoc-phan" className="shell mt-20 md:mt-28">
        <CategoryHeading category="academic" />
        <ol className="mt-10 border-t border-foreground">
          {projectsIn("academic").map((project) => (
            <li key={project.slug} className="border-b">
              <Link
                to="/du-an/$slug"
                params={{ slug: project.slug }}
                className="group grid grid-cols-[5.5rem_minmax(0,1fr)] gap-5 py-7 md:grid-cols-12 md:items-center md:gap-8"
              >
                <div className="md:col-span-2">
                  <div className="md:w-28">
                    <ProjectCover project={project} />
                  </div>
                </div>
                <div className="md:col-span-6">
                  <p className="eyebrow text-muted-foreground">
                    {project.code} · {project.theme}
                  </p>
                  <h3 className="mt-2 text-2xl leading-tight group-hover:italic md:text-4xl">{project.title}</h3>
                </div>
                <p className="col-start-2 text-sm text-muted-foreground md:col-span-3 md:col-start-auto">
                  {project.summary}
                </p>
                <ArrowUpRight
                  className="hidden size-6 justify-self-end transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:block"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section id="mo-rong" className="mt-20 bg-secondary py-20 md:mt-28 md:py-28">
        <div className="shell">
          <CategoryHeading category="extended" />
          <div className="mt-14 grid gap-16 md:grid-cols-12 md:gap-10">
            {projectsIn("extended").map((project, i) => (
              <Link
                key={project.slug}
                to="/du-an/$slug"
                params={{ slug: project.slug }}
                className={`group block ${i === 0 ? "md:col-span-6" : "md:col-span-5 md:col-start-8 md:mt-28"}`}
              >
                <div className="bg-card p-6 md:p-10">
                  <div className="mx-auto max-w-sm">
                    <ProjectCover project={project} />
                  </div>
                </div>
                <p className="eyebrow mt-6 text-primary">
                  {project.code} · {project.theme}
                </p>
                <h3 className="mt-2 text-3xl leading-tight group-hover:italic md:text-4xl">{project.title}</h3>
                <p className="mt-3 text-sm">{project.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="bo-sung" className="bg-olive py-20 text-olive-foreground md:py-28">
        <div className="shell">
          <CategoryHeading category="supplementary" />
          {projectsIn("supplementary").map((project) => (
            <Link
              key={project.slug}
              to="/du-an/$slug"
              params={{ slug: project.slug }}
              className="group mt-14 grid gap-8 border-t border-olive-foreground/40 pt-10 md:grid-cols-12"
            >
              <div className="md:col-span-7">
                <p className="eyebrow opacity-80">
                  {project.code} · {project.theme}
                </p>
                <h3 className="mt-3 text-3xl leading-tight group-hover:italic md:text-5xl">{project.title}</h3>
                <p className="mt-4 max-w-md text-sm opacity-85">{project.summary}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm underline underline-offset-4">
                  Xem dự án <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
              <div className="w-2/3 max-w-64 text-foreground md:col-span-3 md:col-start-10 md:w-full">
                <ProjectCover project={project} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <div className="-mb-24 md:-mb-36" />
    </>
  );
}
