import type { Block } from "./types";

export type Skill = {
  name: string;
  vietnamese: string;
  description: string;
  evidence: { slug: string; detail: string }[];
  limit: string;
};

export const skills: Skill[] = [
  {
    name: "Information Literacy",
    vietnamese: "Năng lực thông tin",
    description: "Đặt từ khóa, tìm tài liệu học thuật, đối chiếu nguồn và cân nhắc mức độ kết luận mà nguồn cho phép.",
    evidence: [
      { slug: "danh-gia-nguon-thong-tin", detail: "11 nguồn đánh giá theo năm tiêu chí, trích dẫn Harvard" },
      { slug: "phu-yen-da-phuong-tien", detail: "Phân tách ba nhóm tư liệu để kiểm chứng" },
    ],
    limit: "Minh chứng ở quy mô bài tập, chưa phải một tổng quan tài liệu có hệ thống.",
  },
  {
    name: "Digital Content Creation",
    vietnamese: "Sáng tạo nội dung số",
    description: "Lên ý tưởng và trình bày cùng một thông điệp qua bài viết, infographic và video ngắn.",
    evidence: [
      { slug: "phu-yen-da-phuong-tien", detail: "Kế hoạch và quy trình cho ba định dạng nội dung" },
      { slug: "sang-tao-voi-ai-tao-sinh", detail: "Bài viết chuyên đề kết hợp infographic" },
    ],
    limit: "Các tệp sản phẩm xuất bản cuối cùng chưa được đính kèm.",
  },
  {
    name: "Data Organisation",
    vietnamese: "Tổ chức dữ liệu",
    description: "Đặt cấu trúc thư mục, quy tắc tên tệp, phiên bản và sao lưu.",
    evidence: [
      { slug: "quan-ly-tep-thu-muc", detail: "Thao tác tạo, sao chép, di chuyển, xóa, khôi phục" },
      { slug: "du-lieu-ca-nhan", detail: "Thiết kế hệ thống phân loại và sao lưu" },
      { slug: "hop-tac-truc-tuyen", detail: "Cây thư mục nhóm ba cấp trên Google Drive" },
    ],
    limit: "Phần dữ liệu cá nhân được làm trên tình huống giả định.",
  },
  {
    name: "AI Literacy",
    vietnamese: "Hiểu biết về AI",
    description: "Đọc đầu ra của AI với thái độ thẩm định: nhận ra lỗi, giới hạn và câu chuyện đạo đức đi kèm.",
    evidence: [
      { slug: "sang-tao-voi-ai-tao-sinh", detail: "Loại ảnh sai văn hóa, viết lại văn bản, phân tích đạo đức" },
      { slug: "prompt-dien-anh", detail: "So sánh chất lượng câu trả lời giữa các phiên bản" },
    ],
    limit: "Bài 6 về sử dụng AI có trách nhiệm đang chờ tài liệu.",
  },
  {
    name: "Prompt Engineering",
    vietnamese: "Thiết kế câu lệnh",
    description: "Viết prompt có vai trò, bối cảnh, cấu trúc, ví dụ mẫu và ràng buộc.",
    evidence: [
      { slug: "prompt-dien-anh", detail: "9 prompt trên 3 tác vụ, 3 cấp độ" },
      { slug: "sang-tao-voi-ai-tao-sinh", detail: "Prompt cho văn bản, hình ảnh và thiết kế" },
    ],
    limit: "So sánh dựa trên đánh giá định tính, chưa có thang chấm lặp lại.",
  },
  {
    name: "Digital Collaboration",
    vietnamese: "Cộng tác số",
    description: "Phân công, đồng soạn thảo, họp trực tuyến và giữ một nguồn tài liệu chung.",
    evidence: [{ slug: "hop-tac-truc-tuyen", detail: "Một tuần làm việc nhóm với Zalo, Docs, Drive, Zoom" }],
    limit: "Minh chứng từ một dự án nhóm ngắn hạn.",
  },
];

export const reflectionLead =
  "Hành trình này bắt đầu từ việc đặt một tệp vào đúng chỗ, đi qua việc hỏi một nguồn tin có đáng tin không, rồi đến việc đối thoại và sáng tạo cùng AI mà vẫn giữ quyền quyết định cho mình.";

export const reflections: { title: string; block: Block }[] = [
  {
    title: "Kiến thức đã thu nhận",
    block: {
      source: "doc",
      items: [
        "Năm tiêu chí đánh giá nguồn: tác giả, nơi xuất bản, phương pháp, trích dẫn, tính cập nhật",
        "Các kỹ thuật prompt: nhập vai, suy luận từng bước, ví dụ mẫu, ràng buộc",
        "Giới hạn của AI tạo sinh: ảo giác thông tin, đồng nhất hóa thẩm mỹ",
        "Tương quan giữa phim và du lịch không tự nó là quan hệ nhân quả",
      ],
    },
  },
  {
    title: "Kỹ năng đã phát triển",
    block: {
      source: "proposed",
      items: [
        "Tổ chức tệp và phiên bản để người khác cũng tìm được",
        "Đọc một câu trả lời của AI như một bản nháp cần biên tập",
        "Chuyển một chủ đề nghiên cứu thành nhiều định dạng nội dung",
        "Điều phối công việc nhóm bằng quy ước rõ ràng",
      ],
    },
  },
  {
    title: "Thách thức đã gặp",
    block: {
      source: "doc",
      items: [
        "Đồng soạn thảo gây ghi đè và lệch định dạng",
        "Giới hạn thời lượng họp và lịch học khác nhau",
        "Nén nội dung nghiên cứu vào video 75 giây",
        "AI tạo ảnh sai chi tiết văn hóa; phông thiết kế lỗi dấu tiếng Việt",
      ],
    },
  },
  {
    title: "Điều cần cải thiện",
    block: {
      source: "proposed",
      items: [
        "Lưu và đính kèm sản phẩm cuối cùng cùng với báo cáo",
        "Đối chiếu kỹ phần nhận xét với bảng số liệu trước khi nộp",
        "Đưa tài liệu nguồn vào prompt và kiểm tra lại đầu ra",
        "Viết phần tự phản tư ngay sau mỗi bài, khi trải nghiệm còn mới",
      ],
    },
  },
  {
    title: "Mục tiêu học tập tiếp theo",
    block: {
      source: "proposed",
      items: [
        "Thực hành một khảo sát với dữ liệu thật, có sự đồng ý của người tham gia",
        "Xây dựng bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm",
        "Phát triển dựng video và thiết kế thị giác cho chủ đề điện ảnh",
      ],
    },
  },
];
