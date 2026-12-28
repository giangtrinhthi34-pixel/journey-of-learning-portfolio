import { createFileRoute, Link } from "@tanstack/react-router";

import { PortfolioPdfLink } from "@/components/site/pdf-link";
import { owner, pageHead } from "@/data/site";

export const Route = createFileRoute("/lien-he")({
  head: () =>
    pageHead(
      "Liên hệ — My Digital Portfolio | Trịnh Thị Thùy Linh",
      "Thông tin liên hệ và lời kết cho portfolio của Trịnh Thị Thùy Linh.",
    ),
  component: ContactPage,
});

const rows = [
  { label: "Email", value: "[Email — đang cập nhật]" },
  { label: "Facebook", value: "[Liên kết tùy chọn — chưa cung cấp]" },
  { label: "LinkedIn", value: "[Liên kết tùy chọn — chưa cung cấp]" },
];

function ContactPage() {
  return (
    <section className="shell pt-12 md:pt-20">
      <p className="eyebrow rise text-muted-foreground">Trang cuối</p>
      <h1 className="rise mt-3 text-6xl leading-none md:text-9xl">Liên hệ</h1>

      <div className="mt-14 grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-3xl leading-snug italic">
            Cảm ơn bạn đã đọc đến đây. Portfolio này vẫn đang được viết tiếp, cùng với những điều tôi còn
            đang học.
          </p>
          <Link to="/du-an" className="mt-8 inline-block text-sm underline underline-offset-4">
            Xem lại các dự án
          </Link>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="border-b border-foreground pb-5 font-serif text-4xl">{owner.name}</p>
          <dl>
            {rows.map((row) => (
              <div key={row.label} className="grid gap-1 border-b py-5 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="eyebrow text-muted-foreground">{row.label}</dt>
                <dd className="text-muted-foreground">{row.value}</dd>
              </div>
            ))}
            <div className="grid gap-1 border-b py-5 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <dt className="eyebrow text-muted-foreground">Học tại</dt>
              <dd>
                {owner.faculty}, {owner.school}
              </dd>
            </div>
          </dl>
          <PortfolioPdfLink className="mt-8 inline-flex min-h-12 items-center bg-foreground px-7 text-sm font-normal text-background hover:bg-primary" />
        </div>
      </div>
    </section>
  );
}
