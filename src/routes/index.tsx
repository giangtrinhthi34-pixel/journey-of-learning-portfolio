import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ProjectCover } from "@/components/site/project-cover";
import { featuredSlugs, findProject, projects, projectsIn } from "@/data/projects";
import { intro, keywords, owner, pageHead } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "My Digital Portfolio — A Journey of Learning | Trịnh Thị Thùy Linh",
      "Portfolio kỹ năng số của Trịnh Thị Thùy Linh: bài tập học phần, dự án điện ảnh và phản tư học tập.",
    ),
  component: Home,
});

const coverLayout = [
  { slug: "phu-yen-da-phuong-tien", className: "left-0 top-10 w-[46%] -rotate-3" },
  { slug: "prompt-dien-anh", className: "right-0 top-0 w-[48%] rotate-2" },
  { slug: "sang-tao-voi-ai-tao-sinh", className: "left-[27%] top-[32%] w-[47%] -rotate-1" },
];

function Home() {
  const featured = featuredSlugs.flatMap((slug) => findProject(slug) ?? []);
  const journey = projectsIn("academic");

  return (
    <>
      <section className="shell pt-10 md:pt-16">
        <div className="rise flex flex-wrap items-baseline justify-between gap-2 border-b border-foreground pb-3">
          <p className="eyebrow">{owner.name}</p>
          <p className="eyebrow text-muted-foreground">Digital Skills · Learning · Creativity</p>
        </div>

        <h1 className="rise mt-6 text-[clamp(3rem,12.2vw,10.5rem)] leading-[0.9] tracking-tight [animation-delay:80ms]">
          <span className="block">MY DIGITAL</span>
          <span className="block md:pl-[0.9em]">PORTFOLIO</span>
        </h1>

        <div className="mt-8 grid gap-12 md:mt-12 md:grid-cols-12">
          <div className="rise [animation-delay:180ms] md:col-span-5">
            <p className="font-serif text-3xl text-primary italic md:text-4xl">A Journey of Learning</p>
            <p className="mt-6 max-w-md text-base">{intro}</p>
            <Link
              to="/du-an"
              className="group mt-9 inline-flex min-h-12 items-center gap-4 bg-foreground px-7 text-sm font-normal text-background transition-colors hover:bg-primary"
            >
              Explore My Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>

          <div className="rise relative aspect-[5/5] [animation-delay:260ms] md:col-span-6 md:col-start-7 md:-mt-6">
            {coverLayout.map(({ slug, className }) => {
              const project = findProject(slug);
              return project ? (
                <Link
                  key={slug}
                  to="/du-an/$slug"
                  params={{ slug }}
                  className={`group absolute transition-transform duration-500 hover:z-10 hover:rotate-0 ${className}`}
                >
                  <ProjectCover project={project} priority />
                </Link>
              ) : null;
            })}
          </div>
        </div>
      </section>

      <section aria-label="Ba từ khóa" className="shell mt-24 md:mt-32">
        <ul className="grid border-y border-foreground md:grid-cols-3">
          {keywords.map((item, i) => (
            <li key={item.word} className="border-b py-8 last:border-b-0 md:border-r md:border-b-0 md:px-8 md:first:pl-0 md:last:border-r-0">
              <p className="eyebrow text-muted-foreground">0{i + 1}</p>
              <h2 className="mt-3 text-3xl italic">{item.word}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{item.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell mt-24 md:mt-36">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-primary">Tuyển chọn</p>
            <h2 className="mt-2 text-5xl md:text-7xl">Dự án nổi bật</h2>
          </div>
          <Link to="/du-an" className="text-sm underline underline-offset-4">
            Xem tất cả {projects.length} mục
          </Link>
        </div>
        <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-12">
          {featured.map((project, i) => (
            <Link
              key={project.slug}
              to="/du-an/$slug"
              params={{ slug: project.slug }}
              className={`group block ${["md:col-span-5", "md:col-span-4 md:mt-24", "md:col-span-3 md:mt-12"][i] ?? ""}`}
            >
              <ProjectCover project={project} />
              <p className="eyebrow mt-5 text-muted-foreground">
                {project.code} · {project.theme}
              </p>
              <h3 className="mt-2 text-2xl leading-tight decoration-1 underline-offset-4 group-hover:underline md:text-3xl">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{project.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-24 bg-olive py-20 text-olive-foreground md:mt-36 md:py-28">
        <div className="shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow opacity-80">Hành trình</p>
            <h2 className="mt-3 text-4xl leading-tight md:text-5xl">Không chỉ là việc đã làm, mà là cách đã học</h2>
            <p className="mt-6 text-sm opacity-85">
              Sáu chặng theo sáu bài tập: từ sắp đặt dữ liệu, kiểm chứng thông tin đến sáng tạo và chịu
              trách nhiệm với công cụ mình dùng.
            </p>
            <Link to="/ky-nang" className="mt-8 inline-block text-sm underline underline-offset-4">
              Đọc phần phản tư
            </Link>
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {journey.map((project) => (
              <li key={project.slug} className="border-t border-olive-foreground/30 last:border-b">
                <Link
                  to="/du-an/$slug"
                  params={{ slug: project.slug }}
                  className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline gap-3 py-5 transition-[padding] hover:pl-3 sm:grid-cols-[4rem_10rem_minmax(0,1fr)]"
                >
                  <span className="eyebrow opacity-75">{project.code}</span>
                  <span className="font-serif text-2xl italic">{project.theme}</span>
                  <span className="col-start-2 text-sm opacity-85 sm:col-start-3">
                    {project.title}
                    {project.pages === 0 ? " (chờ tài liệu)" : ""}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
