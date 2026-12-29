import { academicProjects } from "./academic";
import { extendedProjects } from "./more-projects";
import type { Category, Project, Source } from "./types";

export const projects: Project[] = [...academicProjects, ...extendedProjects];

export const projectsIn = (category: Category) => projects.filter((p) => p.category === category);

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);

export const categories: Record<Category, { letter: string; name: string; description: string }> = {
  academic: {
    letter: "A",
    name: "6 hồ sơ cốt lõi",
    description: "Sáu hồ sơ ưu tiên hàng đầu của học phần Nhập môn Công nghệ số và Trí tuệ nhân tạo.",
  },
  extended: {
    letter: "B",
    name: "Dự án mở rộng",
    description: "Hai dự án đi xa hơn: kể chuyện đa phương tiện và đọc số liệu xã hội.",
  },
};

export const sourceLabels: Record<Source, { label: string; hint: string }> = {
  brief: { label: "Theo đề bài", hint: "Trích từ tài liệu yêu cầu bài tập" },
  doc: { label: "Theo bài làm", hint: "Lấy từ tài liệu gốc của bài làm" },
  proposed: { label: "Đề xuất", hint: "Diễn giải gợi ý, chờ chủ portfolio xác nhận" },
  missing: { label: "Còn thiếu", hint: "Chưa có tài liệu hoặc minh chứng" },
  roleplay: { label: "Nhập vai", hint: "Tình huống nhập vai nhân vật, không đồng nhất hồ sơ cá nhân" },
};

export const featuredSlugs = ["phu-yen-da-phuong-tien", "prompt-dien-anh", "sang-tao-voi-ai-tao-sinh"];

/** 8-row transparency table: 6 core profiles + 2 extended projects. */
export const transparencyRows: { code: string; title: string; kind: string; evidence: string; note: string }[] = [
  {
    code: "Bài 1",
    title: "Quản lý tệp & dữ liệu cá nhân",
    kind: "Hồ sơ cốt lõi",
    evidence: "Nêu trong tài liệu; cần bổ sung minh chứng",
    note: "Số liệu ví dụ 176/200 tệp (88%) là mô phỏng",
  },
  {
    code: "Bài 2",
    title: "Thẩm định nguồn học thuật",
    kind: "Hồ sơ cốt lõi",
    evidence: "Nêu trong tài liệu; cần xác minh danh mục",
    note: "11 nguồn (8 bài báo, 1 sách, 2 nguồn mở); cần đối chiếu chuẩn Harvard",
  },
  {
    code: "Bài 3",
    title: "Prompt Engineering",
    kind: "Hồ sơ cốt lõi",
    evidence: "Nêu trong tài liệu; cần bổ sung ảnh chụp màn hình",
    note: "GPT-4o & Gemini; đã loại bản trùng",
  },
  {
    code: "Bài 4",
    title: "Hợp tác & điều phối nhóm",
    kind: "Hồ sơ cốt lõi",
    evidence: "Nêu trong tài liệu; cần xác nhận tài khoản minh chứng",
    note: "Nhóm 19 — 5 thành viên; tên người khác đã che",
  },
  {
    code: "Bài 5",
    title: "Sáng tạo nội dung với AI tạo sinh",
    kind: "Hồ sơ cốt lõi",
    evidence: "Nêu trong tài liệu; cần tệp xuất bản cuối",
    note: "Tỷ trọng AI <40% là con số trong báo cáo, chưa kiểm chứng độc lập",
  },
  {
    code: "Bài 6",
    title: "Sử dụng AI có đạo đức và trách nhiệm",
    kind: "Hồ sơ cốt lõi",
    evidence: "Nhập vai; đề xuất chờ xác nhận; cần bổ sung minh chứng",
    note: "Tình huống nhập vai Hoàng Anh, không đồng nhất hồ sơ cá nhân",
  },
  {
    code: "Mở rộng 1",
    title: "Phú Yên – Từ màn ảnh đến điểm đến",
    kind: "Dự án mở rộng",
    evidence: "Nêu trong tài liệu; cần tệp xuất bản cuối",
    note: "Bài viết, infographic, video chưa được đính kèm",
  },
  {
    code: "Mở rộng 2",
    title: "MXH & mức độ hài lòng cuộc sống sinh viên",
    kind: "Dự án mở rộng",
    evidence: "Mô phỏng — mẫu giả định N = 100",
    note: "Không phải kết quả khảo sát thực tế",
  },
];
