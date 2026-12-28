import { academicProjects } from "./academic";
import { extendedProjects, supplementaryProjects } from "./more-projects";
import type { Category, Project, Source } from "./types";

export const projects: Project[] = [...academicProjects, ...extendedProjects, ...supplementaryProjects];

export const projectsIn = (category: Category) => projects.filter((p) => p.category === category);

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);

export const categories: Record<Category, { letter: string; name: string; description: string }> = {
  academic: {
    letter: "A",
    name: "Bài tập học phần",
    description: "Sáu bài tập chính của học phần Nhập môn Công nghệ số và Trí tuệ nhân tạo.",
  },
  extended: {
    letter: "B",
    name: "Dự án mở rộng",
    description: "Hai dự án đi xa hơn: kể chuyện đa phương tiện và đọc số liệu xã hội.",
  },
  supplementary: {
    letter: "C",
    name: "Dự án bổ sung",
    description: "Một bài thực hành bổ trợ về việc gìn giữ dữ liệu cá nhân.",
  },
};

export const sourceLabels: Record<Source, { label: string; hint: string }> = {
  brief: { label: "Theo đề bài", hint: "Trích từ tài liệu yêu cầu bài tập" },
  doc: { label: "Theo bài làm", hint: "Lấy từ tài liệu gốc của bài làm" },
  proposed: { label: "Đề xuất", hint: "Diễn giải gợi ý, chờ chủ portfolio xác nhận" },
  missing: { label: "Còn thiếu", hint: "Chưa có tài liệu hoặc minh chứng" },
};

export const featuredSlugs = ["prompt-dien-anh", "phu-yen-da-phuong-tien", "hop-tac-truc-tuyen"];
