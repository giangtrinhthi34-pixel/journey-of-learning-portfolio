import { transparencyRows } from "./projects";
import type { Block } from "./types";

export type Skill = {
  name: string;
  vietnamese: string;
  description: string;
  evidence: { slug: string; detail: string }[];
  challenge: string;
  fix: string;
  next: string;
};

export const skills: Skill[] = [
  {
    name: "Quản lý & thẩm định dữ liệu",
    vietnamese: "Data Management & Verification",
    description:
      "Tổ chức tệp, thư mục, phiên bản và sao lưu; tìm tài liệu học thuật, đối chiếu nguồn và cân nhắc mức độ kết luận mà nguồn cho phép.",
    evidence: [
      { slug: "quan-ly-tep-thu-muc", detail: "12 thao tác tạo, sao chép, di chuyển, xóa, khôi phục; thiết kế cây thư mục và lịch sao lưu" },
      { slug: "danh-gia-nguon-thong-tin", detail: "11 nguồn đánh giá theo năm tiêu chí, trích dẫn Harvard" },
    ],
    challenge: "Phân biệt sao chép với di chuyển, bản gốc với bản trùng; nguồn chính thức vẫn có thể mang tính quảng bá.",
    fix: "Quy ước đặt tên và một nguồn dữ liệu duy nhất; đối chiếu từng nguồn theo năm tiêu chí trước khi xếp hạng.",
    next: "Thực hiện một tổng quan tài liệu có hệ thống trên dữ liệu thật, có sự đồng ý của người tham gia.",
  },
  {
    name: "Hợp tác & điều phối nhóm",
    vietnamese: "Digital Collaboration",
    description:
      "Phân công, đồng soạn thảo, họp trực tuyến và giữ một nguồn tài liệu chung với Zalo, Google Docs, Google Drive và Zoom.",
    evidence: [{ slug: "hop-tac-truc-tuyen", detail: "Một tuần làm việc nhóm với bốn công cụ, cây thư mục ba cấp và phân quyền truy cập" }],
    challenge: "Đồng soạn thảo gây ghi đè và lệch định dạng; phòng Zoom miễn phí giới hạn 40 phút; tệp gửi rời rạc dễ dùng nhầm bản cũ.",
    fix: "Phân vùng theo người phụ trách, chế độ Đề xuất và Lịch sử phiên bản; gửi chương trình họp trước; mọi tệp đặt trên Drive kèm mã phiên bản.",
    next: "Áp dụng quy chuẩn điều phối cho một dự án nhóm dài hạn hơn, có bảng phân công và đánh giá giữa kỳ.",
  },
  {
    name: "Prompt & nội dung số",
    vietnamese: "Prompting & Digital Content",
    description:
      "Viết prompt có vai trò, bối cảnh, cấu trúc, ví dụ mẫu và ràng buộc; chuyển một thông điệp qua bài viết, infographic và video ngắn.",
    evidence: [
      { slug: "prompt-dien-anh", detail: "9 prompt trên 3 tác vụ, 3 cấp độ; so sánh chất lượng câu trả lời" },
      { slug: "sang-tao-voi-ai-tao-sinh", detail: "Bài viết chuyên đề kết hợp infographic với sự hỗ trợ của AI tạo sinh" },
      { slug: "phu-yen-da-phuong-tien", detail: "Chiến dịch đa phương tiện: một thông điệp, ba định dạng" },
    ],
    challenge: "AI tạo ảnh sai chi tiết văn hóa; phông thiết kế lỗi dấu tiếng Việt; nén nội dung nghiên cứu vào video 75 giây.",
    fix: "Loại phương án sai và viết lại văn bản; thay phông, giảm chữ, tự thêm thanh mã màu; mỗi cảnh video một ý, bỏ thuật ngữ hàn lâm.",
    next: "Phát triển dựng video và thiết kế thị giác cho chủ đề điện ảnh; đính kèm tệp xuất bản cuối cùng cùng báo cáo.",
  },
  {
    name: "Tư duy phản biện & đạo đức AI",
    vietnamese: "Critical Thinking & AI Ethics",
    description:
      "Đọc đầu ra của AI với thái độ thẩm định: nhận ra lỗi, giới hạn, rủi ro đạo đức và câu chuyện trách nhiệm đi kèm.",
    evidence: [
      { slug: "bai-6", detail: "Sáu khía cạnh rủi ro đạo đức và sáu nguyên tắc cá nhân đề xuất (tình huống nhập vai)" },
      { slug: "sang-tao-voi-ai-tao-sinh", detail: "Loại ảnh sai văn hóa, viết lại văn bản, phân tích đạo đức" },
      { slug: "prompt-dien-anh", detail: "Kiểm tra AI thực sự đã đọc gì trước khi chấp nhận câu trả lời" },
    ],
    challenge: "Ảo giác thông tin, đồng nhất hóa thẩm mỹ, thiên lệch bối cảnh phương Tây và rủi ro đánh mất tư duy độc lập.",
    fix: "Đối chiếu tên tác giả, số liệu, trích dẫn với nguồn gốc; bổ sung tư liệu Việt Nam; giữ quyền quyết định cho người học.",
    next: "Xác nhận sáu nguyên tắc cá nhân thành quan điểm chính thức và thực hành một nhiệm vụ học tập có minh bạch prompt đầy đủ.",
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

export { transparencyRows };
