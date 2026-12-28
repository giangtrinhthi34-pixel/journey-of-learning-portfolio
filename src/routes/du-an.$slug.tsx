import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Download, ExternalLink, FileText } from "lucide-react";
import type { ReactNode } from "react";

import { FeatureBlock } from "@/components/site/feature-blocks";
import { Gallery } from "@/components/site/image-viewer";
import { ProjectCover } from "@/components/site/project-cover";
import { SourceTag } from "@/components/site/source-tag";
import { categories, findProject, projects } from "@/data/projects";
import { pageHead } from "@/data/site";
import type { Block, Project } from "@/data/types";
import { asset, pageImage } from "@/lib/assets";

export const Route = createFileRoute("/du-an/$slug")({
  loader: ({ params }) => {
    const project = findProject(params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  head: ({ params }) => {
    const project = findProject(params.slug);
    return project
      ? pageHead(`${project.code}: ${project.title} — Thùy Linh`, project.summary)
      : { meta: [{ title: "Không tìm thấy dự án" }, { name: "robots", content: "noindex" }] };
  },
  component: ProjectPage,
  notFoundComponent: () => (
    <div className="shell py-32">
      <h1 className="text-4xl">Không tìm thấy dự án</h1>
      <Link to="/du-an" className="mt-6 inline-block underline underline-offset-4">
        Về danh sách dự án
      </Link>
    </div>
  ),
});

function Section({ id, title, block, children }: { id: string; title: string; block?: Block; children?: ReactNode }) {
  return (
    <section id={id} className="grid scroll-mt-24 gap-4 border-t py-10 md:grid-cols-12 md:gap-8 md:py-14">
      <div className="md:col-span-3">
        <h2 className="text-2xl md:text-3xl">{title}</h2>
        {block ? (
          <div className="mt-2">
            <SourceTag source={block.source} />
          </div>
        ) : null}
      </div>
      <div className="min-w-0 md:col-span-8 md:col-start-5">
        {block ? <BlockBody block={block} /> : null}
        {children}
      </div>
    </section>
  );
}

function BlockBody({ block }: { block: Block }) {
  return (
    <>
      {block.text ? (
        <p className={block.source === "missing" ? "text-muted-foreground" : "max-w-2xl"}>{block.text}</p>
      ) : null}
      {block.items ? (
        <ul className="max-w-2xl">
          {block.items.map((item) => (
            <li key={item} className="border-b py-2.5 first:pt-0 last:border-b-0">
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

function Documents({ project }: { project: Project }) {
  const pdf = asset(`${project.slug}.pdf`);
  const docx = asset(`${project.slug}.docx`);
  const action = "inline-flex min-h-11 items-center gap-2 border border-foreground px-4 text-sm font-normal hover:bg-foreground hover:text-background";

  return (
    <div>
      <p className="eyebrow text-muted-foreground">Tài liệu gốc · {project.pages} trang</p>
      <p className="mt-1 font-serif text-xl">{project.documentTitle ?? project.title}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a href={pdf} target="_blank" rel="noreferrer" className={action}>
          <FileText className="size-4" aria-hidden /> Mở PDF
        </a>
        <a href={pdf} download={`${project.slug}.pdf`} className={action}>
          <Download className="size-4" aria-hidden /> Tải PDF
        </a>
        <a href={docx} download={`${project.slug}.docx`} className={action}>
          <Download className="size-4" aria-hidden /> Tải Word
        </a>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Bản công khai: mã sinh viên, thông tin tài khoản và tên người khác trong ảnh chụp đã được che.
      </p>
      <div className="mt-6">
        <Gallery
          variant="pages"
          title={project.title}
          items={Array.from({ length: project.pages }, (_, i) => ({
            src: pageImage(project.slug, i + 1),
            label: `Trang ${i + 1}`,
          }))}
        />
      </div>
    </div>
  );
}

function ProjectPage() {
  const { slug } = Route.useLoaderData();
  const project = findProject(slug);
  if (!project) return null;
  const position = projects.indexOf(project);
  const previous = projects[position - 1];
  const next = projects[position + 1];

  return (
    <article key={project.slug}>
      <header className="shell pt-8 md:pt-12">
        <Link to="/du-an" className="inline-flex items-center gap-2 text-sm hover:underline">
          <ArrowLeft className="size-4" aria-hidden /> Tất cả dự án
        </Link>
        <div className="mt-8 grid gap-10 md:grid-cols-12">
          <div className="rise md:col-span-8">
            <p className="eyebrow text-primary">
              {categories[project.category].letter}. {categories[project.category].name} · {project.code}
            </p>
            <h1 className="mt-4 text-5xl leading-[1.02] md:text-7xl">{project.title}</h1>
            <p className="mt-6 max-w-xl font-serif text-xl italic md:text-2xl">{project.summary}</p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm">
              <div>
                <dt className="eyebrow text-muted-foreground">Chặng</dt>
                <dd>{project.theme}</dd>
              </div>
              {project.date ? (
                <div>
                  <dt className="eyebrow text-muted-foreground">Thời gian</dt>
                  <dd>{project.date}</dd>
                </div>
              ) : null}
              <div>
                <dt className="eyebrow text-muted-foreground">Tài liệu</dt>
                <dd>{project.pages ? `${project.pages} trang` : "Chưa có"}</dd>
              </div>
            </dl>
          </div>
          <div className="w-1/2 md:col-span-3 md:col-start-10 md:w-full">
            <ProjectCover project={project} priority />
          </div>
        </div>
        {project.caveat ? (
          <p role="note" className="mt-10 border-l-2 border-destructive bg-card p-5 text-sm font-normal">
            {project.caveat}
          </p>
        ) : null}
      </header>

      <div className="shell mt-14">
        <Section id="gioi-thieu" title="Giới thiệu" block={project.intro} />
        <Section id="muc-tieu" title="Mục tiêu" block={project.objectives} />
        <Section id="nhiem-vu" title="Nhiệm vụ" block={project.task} />
        <Section id="quy-trinh" title="Quy trình & phương pháp" block={project.process} />
        {project.features.length ? (
          <div className="space-y-14 border-t py-10 md:py-14">
            {project.features.map((feature) => (
              <FeatureBlock key={feature.title} feature={feature} />
            ))}
          </div>
        ) : null}
        <Section id="cong-cu" title="Công cụ" block={project.tools} />
        <Section id="san-pham" title="Sản phẩm cuối" block={project.product} />

        <Section id="minh-chung" title="Minh chứng">
          <div className="space-y-14">
            {project.pages ? <Documents project={project} /> : null}
            {project.figures.length ? (
              <div>
                <p className="eyebrow mb-4 text-muted-foreground">Hình trong báo cáo</p>
                <Gallery
                  variant="figures"
                  title={project.title}
                  items={project.figures.map((f) => ({ src: asset(f.file), label: f.caption }))}
                />
              </div>
            ) : null}
            {project.links.length ? (
              <div>
                <p className="eyebrow mb-2 text-muted-foreground">Liên kết</p>
                <ul>
                  {project.links.map((link) => (
                    <li key={link.url} className="border-b">
                      <a href={link.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 py-3 text-sm hover:underline">
                        {link.label}
                        <ExternalLink className="size-4 shrink-0" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {project.missing.length ? (
              <div className="border border-dashed border-foreground/40 p-6">
                <SourceTag source="missing" />
                <ul className="mt-3 space-y-1 text-sm">
                  {project.missing.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </Section>

        <Section id="phan-tu" title="Phản tư" block={project.reflection} />
        <Section id="ket-qua" title="Điều học được" block={project.outcomes} />

        <nav aria-label="Dự án khác" className="grid gap-px border-y border-foreground sm:grid-cols-2">
          {previous ? (
            <Link to="/du-an/$slug" params={{ slug: previous.slug }} className="group py-8 pr-6">
              <span className="eyebrow flex items-center gap-2 text-muted-foreground">
                <ArrowLeft className="size-3" aria-hidden /> {previous.code}
              </span>
              <span className="mt-2 block font-serif text-2xl group-hover:italic">{previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to="/du-an/$slug" params={{ slug: next.slug }} className="group py-8 sm:pl-6 sm:text-right">
              <span className="eyebrow flex items-center gap-2 text-muted-foreground sm:justify-end">
                {next.code} <ArrowRight className="size-3" aria-hidden />
              </span>
              <span className="mt-2 block font-serif text-2xl group-hover:italic">{next.title}</span>
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  );
}
