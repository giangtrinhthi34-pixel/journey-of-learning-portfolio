import { createFileRoute, Link } from "@tanstack/react-router";

import { SourceTag } from "@/components/site/source-tag";
import { findProject } from "@/data/projects";
import { pageHead } from "@/data/site";
import { reflectionLead, reflections, skills } from "@/data/skills";

export const Route = createFileRoute("/ky-nang")({
  head: () =>
    pageHead(
      "Kỹ năng & Phản tư — My Digital Portfolio | Thùy Linh",
      "Sáu nhóm kỹ năng số gắn với minh chứng cụ thể, cùng phản tư về hành trình học tập.",
    ),
  component: SkillsPage,
});

function SkillsPage() {
  return (
    <>
      <section className="shell pt-12 md:pt-20">
        <p className="eyebrow rise text-muted-foreground">Nhìn lại</p>
        <h1 className="rise mt-3 text-5xl leading-none md:text-8xl">
          Skills <em>&</em> Reflection
        </h1>
        <p className="mt-8 max-w-xl text-sm text-muted-foreground">
          Mỗi kỹ năng chỉ được nêu khi có bài làm đi kèm, và có ghi rõ minh chứng ấy chưa cho thấy điều gì.
        </p>
      </section>

      <section id="ky-nang-so" className="shell mt-16 md:mt-24">
        <h2 className="border-b border-foreground pb-4 text-3xl md:text-4xl">
          <span className="mr-4 text-primary italic">A.</span>Digital Skills
        </h2>
        <ol>
          {skills.map((skill, i) => (
            <li key={skill.name} className="grid gap-6 border-b py-10 md:grid-cols-12 md:gap-8">
              <p className="font-serif text-4xl text-muted-foreground italic md:col-span-1">{i + 1}</p>
              <div className="md:col-span-5">
                <h3 className="text-3xl leading-tight">{skill.name}</h3>
                <p className="eyebrow mt-2 text-primary">{skill.vietnamese}</p>
                <p className="mt-4 text-sm">{skill.description}</p>
              </div>
              <div className="md:col-span-6">
                <ul>
                  {skill.evidence.map((item) => {
                    const project = findProject(item.slug);
                    return (
                      <li key={item.slug} className="border-b">
                        <Link to="/du-an/$slug" params={{ slug: item.slug }} className="group grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 py-3 text-sm">
                          <span className="font-serif italic">{project?.code}</span>
                          <span className="group-hover:underline">{item.detail}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">Giới hạn: {skill.limit}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="phan-tu" className="mt-20 bg-secondary py-20 md:mt-28 md:py-28">
        <div className="shell">
          <h2 className="text-3xl md:text-4xl">
            <span className="mr-4 text-primary italic">B.</span>Learning Reflection
          </h2>
          <div className="mt-10 grid md:grid-cols-12">
            <blockquote className="md:col-span-10 md:col-start-2">
              <p className="font-serif text-3xl leading-snug italic md:text-5xl md:leading-tight">{reflectionLead}</p>
              <footer className="mt-5">
                <SourceTag source="proposed" />
              </footer>
            </blockquote>
          </div>
          <div className="mt-16">
            {reflections.map(({ title, block }) => (
              <section key={title} className="grid gap-4 border-t border-foreground/30 py-10 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <h3 className="text-2xl md:text-3xl">{title}</h3>
                  <div className="mt-2">
                    <SourceTag source={block.source} />
                  </div>
                </div>
                <ul className="md:col-span-7 md:col-start-6">
                  {block.items?.map((item) => (
                    <li key={item} className="border-b border-foreground/15 py-3 first:pt-0 last:border-b-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
      <div className="-mb-24 md:-mb-36" />
    </>
  );
}
