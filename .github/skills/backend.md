# Skill: strict-rag-agent-backend
**Description**: Chuẩn hóa kiến trúc API Node.js xử lý Strict RAG bảo mật cao, cô lập đa dự án (Multi-tenant) trên nền tảng cơ sở dữ liệu MySQL (XAMPP).

## 1. Quy định chung (Rules)
- **Tham số AI**: Khi gọi API LLM (Anthropic Claude API), bắt buộc phải cấu hình tham số `temperature = 0.0`. Không dùng các mức nhiệt độ cao hơn để triệt tiêu khả năng tự sáng tạo (hallucination) của AI.
- **Xử lý Vector thô**: Do MySQL không hỗ trợ kiểu dữ liệu Vector gốc, toàn bộ logic so sánh tương đồng phải được tính toán ở tầng ứng dụng (In-Memory Processing) thông qua thuật toán Cosine Similarity sau khi đã lọc dữ liệu theo `projectId`.
- **System Prompt Cố Định**: Bắt buộc phải cô lập dữ liệu người dùng gửi lên bằng các ký tự phân tách đặc biệt (XML tags như `<user_query>`) để chống tấn công Prompt Injection.

## 2. Các bước thực hiện (Workflow)
1. **Bước 1**: Tiếp nhận yêu cầu chat qua endpoint `POST /api/v1/projects/:projectId/chat` bao gồm `message` trong phần body.
2. **Bước 2**: Chuyển câu hỏi `message` thành Vector Embedding (1024 chiều) thông qua hàm băm nội bộ `getMockEmbedding`.
3. **Bước 3**: Truy vấn MySQL lấy toàn bộ bản ghi có `project_id = ?`. Chuyển đổi cột `vector_string` từ dạng JSON text ngược về mảng số số thực.
4. **Bước 4**: Chạy hàm `cosineSimilarity` giữa vector câu hỏi và danh sách vector tài liệu. Sắp xếp lấy Top 3 làm chuỗi `context`.
5. **Bước 5**: Cấu hình chuỗi prompt nghiêm ngặt, gửi lên Claude API và trả kết quả JSON về cho giao diện HTML.

## 3. Ví dụ thực tế trong dự án (Examples)
- **Sai (Tránh làm thế này)**: Cho phép AI sử dụng tri thức nền tảng khi tài liệu bị thiếu thông tin hoặc query toàn bộ bảng không lọc theo dự án trước.
- **Đúng (Nên làm thế này)**: Cấu hình System Prompt khóa tư duy:
  ```text
  Bạn là một AI Agent phục vụ riêng cho dự án có ID: {projectId}. Bạn chỉ được phép trả lời câu hỏi dựa TRỰC TIẾP vào thông tin nằm trong các thẻ <context> dưới đây.
  <context>{context}</context>
  Nếu câu hỏi không thể được giải đáp bằng thông tin trong thẻ <context>, bạn PHẢI trả lời chính xác: "Tôi xin lỗi, thông tin này không nằm trong phạm vi tài liệu huấn luyện được cung cấp." và không được giải thích thêm.
  ```

## 4. Checklist kiểm tra lại trước khi hoàn thành
- [ ] Tham số `temperature` đã gán cứng bằng `0`.
- [ ] Toàn bộ kết nối sử dụng cơ chế xử lý bất đồng bộ `async/await`.
