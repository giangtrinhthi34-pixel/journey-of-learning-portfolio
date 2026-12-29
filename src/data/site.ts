export const owner = {
  name: "Trịnh Thị Thùy Linh",
  school: "Trường Đại học Khoa học Xã hội và Nhân văn, ĐHQGHN",
  faculty: "Khoa Văn học",
  field: "Điện ảnh và Nghệ thuật đại chúng",
  course: "Nhập môn Công nghệ số và Trí tuệ nhân tạo",
  lecturer: "PGS.TS Nguyễn Ngọc Đỉnh",
};

export const intro =
  "Tôi là Trịnh Thị Thùy Linh, sinh viên Khoa Văn học, theo học lĩnh vực Điện ảnh và Nghệ thuật đại chúng. Portfolio này ghi lại nơi giao thoa giữa Văn học, Điện ảnh và công nghệ số: cách tôi học, thử nghiệm và phát triển kỹ năng số, từ một thư mục gọn gàng đến một chiến dịch kể chuyện về vùng đất Phú Yên.";

export const keywords = [
  { word: "Digital Skills", note: "Tìm kiếm, tổ chức, cộng tác và làm việc cùng AI." },
  { word: "Learning", note: "Mỗi bài tập là một lần thử, sai và nhìn lại." },
  { word: "Creativity", note: "Điện ảnh là nơi công cụ số gặp cảm quan cá nhân." },
];

export const heroEyebrow = "Digital Portfolio · Editorial Minimalist";

export const nav = [
  { to: "/", label: "Trang chủ" },
  { to: "/du-an", label: "Dự án" },
  { to: "/ky-nang", label: "Kỹ năng & Phản tư" },
  { to: "/lien-he", label: "Liên hệ" },
] as const;

/** Page metadata shared by every route. */
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
