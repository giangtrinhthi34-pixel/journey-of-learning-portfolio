import { Download, Printer } from "lucide-react";

import { FeatureBlock } from "@/components/site/feature-blocks";
import { ProjectCover } from "@/components/site/project-cover";
import { SourceLegend, SourceTag } from "@/components/site/source-tag";
import { categories, projects } from "@/data/projects";
import { intro, keywords, owner } from "@/data/site";
import { reflectionLead, reflections, skills } from "@/data/skills";
import type { Block, Project } from "@/data/types";
import { portfolioPdfUrl } from "@/lib/portfolio-pdf";

function PrintBlock({ title, block }: { title: string; block: Block }) {
  return (
    <div className="grid break-inside-avoid grid-cols-[minmax(0,1fr)] gap-2 border-t py-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 print:grid-cols-[10rem_minmax(0,1fr)]">
      <div>
        <h4 className="font-serif text-lg leading-tight">{title}</h4>
        <SourceTag source={block.source} />
      </div>
      <div className="text-sm">
        {block.text ? <p>{block.text}</p> : null}
        {block.items ? (
          <ul className="list-disc pl-4">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

function PrintProject({ project }: { project: Project }) {
  return (
    <section className="break-before-page pt-12 print:pt-0">
      <div className="grid grid-cols-[minmax(0,1fr)_7rem] gap-6">
        <div>
          <p className="eyebrow text-primary">
            {categories[project.category].letter}. {categories[project.category].name} · {project.code}
          </p>
          <h3 className="mt-2 text-4xl leading-tight">{project.title}</h3>
          <p className="mt-3 font-serif text-lg italic">{project.summary}</p>
          {project.date ? <p className="mt-2 text-sm text-muted-foreground">{project.date}</p> : null}
        </div>
        <ProjectCover project={project} priority />
      </div>
      {project.caveat ? <p className="mt-5 border-l-2 border-destructive pl-4 text-sm font-normal">{project.caveat}</p> : null}
      <div className="mt-6">
        <PrintBlock title="Giới thiệu" block={project.intro} />
        <PrintBlock title="Mục tiêu" block={project.objectives} />
        <PrintBlock title="Nhiệm vụ" block={project.task} />
        <PrintBlock title="Quy trình" block={project.process} />
        {project.features.length ? (
          <div className="space-y-6 border-t py-5">
            {project.features.map((feature) => (
              <FeatureBlock key={feature.title} feature={feature} />
            ))}
          </div>
        ) : null}
        <PrintBlock title="Công cụ" block={project.tools} />
        <PrintBlock title="Sản phẩm cuối" block={project.product} />
        <PrintBlock
          title="Minh chứng"
          block={
            project.pages
              ? {
                  source: "doc",
                  text: `Tài liệu gốc ${project.pages} trang, xem và tải tại trang dự án trên website (mục Dự án › ${project.code}).`,
                }
              : { source: "missing", text: "Chưa có tài liệu." }
          }
        />
        {project.missing.length ? <PrintBlock title="Cần bổ sung" block={{ source: "missing", items: project.missing }} /> : null}
        <PrintBlock title="Phản tư" block={project.reflection} />
        <PrintBlock title="Điều học được" block={project.outcomes} />
      </div>
    </section>
  );
}

export function PrintDocument() {
  const button = "inline-flex min-h-11 items-center gap-2 border border-foreground px-5 text-sm font-normal hover:bg-accent";

  return (
    <div className="shell max-w-4xl! print:px-0">
      <div className="flex flex-wrap gap-3 pt-8 print:hidden">
        {portfolioPdfUrl ? (
          <a href={portfolioPdfUrl} download="portfolio-trinh-thi-thuy-linh.pdf" className={button}>
            <Download className="size-4" aria-hidden /> Tải file PDF
          </a>
        ) : null}
        <button type="button" onClick={() => window.print()} className={button}>
          <Printer className="size-4" aria-hidden /> In trang này
        </button>
      </div>

      <section className="flex min-h-[60vh] flex-col justify-between py-12 print:min-h-[255mm] print:py-0">
        <p className="eyebrow border-b border-foreground pb-3">{owner.school}</p>
        <div>
          <h1 className="text-6xl leading-[0.95] md:text-8xl print:text-8xl">
            MY DIGITAL
            <br />
            PORTFOLIO
          </h1>
          <p className="mt-6 font-serif text-3xl text-primary italic">A Journey of Learning</p>
        </div>
        <div className="border-t border-foreground pt-4">
          <p className="font-serif text-2xl">{owner.name}</p>
          <p className="text-sm text-muted-foreground">
            {owner.faculty} · {owner.field}
          </p>
          <p className="text-sm text-muted-foreground">Học phần: {owner.course}</p>
        </div>
      </section>

      <section className="break-before-page pt-12 print:pt-0">
        <h2 className="text-4xl">Mở đầu</h2>
        <p className="mt-4">{intro}</p>
        <ul className="mt-6">
          {keywords.map((k) => (
            <li key={k.word} className="border-t py-3">
              <span className="font-serif text-xl italic">{k.word}</span>
              <span className="ml-4 text-sm text-muted-foreground">{k.note}</span>
            </li>
          ))}
        </ul>
        <h2 className="mt-10 text-4xl">Mục lục</h2>
        <ol className="mt-4">
          {projects.map((p) => (
            <li key={p.slug} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-t py-2 text-sm">
              <span className="font-serif italic">{p.code}</span>
              <span>
                {p.title}
                {p.pages === 0 ? " (chờ tài liệu)" : ""}
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <SourceLegend />
        </div>
      </section>

      {projects.map((project) => (
        <PrintProject key={project.slug} project={project} />
      ))}

      <section className="break-before-page pt-12 print:pt-0">
        <h2 className="text-4xl">Digital Skills</h2>
        {skills.map((skill) => (
          <div key={skill.name} className="break-inside-avoid border-t py-4">
            <h3 className="text-2xl">
              {skill.name} <span className="text-base text-muted-foreground italic">— {skill.vietnamese}</span>
            </h3>
            <p className="text-sm">{skill.description}</p>
            <p className="mt-1 text-sm">
              <strong className="font-medium">Minh chứng:</strong>{" "}
              {skill.evidence.map((e) => `${projects.find((p) => p.slug === e.slug)?.code ?? ""}: ${e.detail}`).join("; ")}.
            </p>
            <p className="text-xs text-muted-foreground">Giới hạn: {skill.limit}</p>
          </div>
        ))}
      </section>

      <section className="break-before-page pt-12 print:pt-0">
        <h2 className="text-4xl">Learning Reflection</h2>
        <p className="mt-4 font-serif text-2xl italic">{reflectionLead}</p>
        <SourceTag source="proposed" />
        <div className="mt-6">
          {reflections.map((r) => (
            <PrintBlock key={r.title} title={r.title} block={r.block} />
          ))}
        </div>
        <div className="mt-12 break-inside-avoid border-t border-foreground pt-5">
          <h2 className="text-3xl">Liên hệ</h2>
          <p className="mt-2">{owner.name}</p>
          <p className="text-sm text-muted-foreground">Email: [đang cập nhật]</p>
          <p className="mt-3 font-serif italic">
            Cảm ơn bạn đã đọc đến đây. Portfolio này vẫn đang được viết tiếp.
          </p>
        </div>
      </section>
    </div>
  );
}
