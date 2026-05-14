# Skill: chatbot-feature-dev-flow
**Description**: Kịch bản hướng dẫn Claude Code tự động phân tích cấu trúc MySQL, tự code API và tự tạo bài test bẫy AI Agent.

## 1. Quy định chung (Rules)
- **Yêu cầu phân tích trước khi viết**: Khi nhận lệnh code tính năng, Claude Code phải tự động đối chiếu mã nguồn thực tế với file `skills/backend.md` và `mcps/database.md`.
- **Yêu cầu Test Bẫy (Antagonist Testing)**: Mỗi khi hoàn thành xong logic API Chat, bắt buộc phải tạo một kịch bản test tự động gửi câu hỏi nằm hoàn toàn bên ngoài phạm vi dữ liệu đã nạp để kiểm tra xem hệ thống có từ chối chính xác không.

## 2. Các bước thực hiện (Workflow)
1. **Bước 1**: Đọc file `src/utils/db.js` để hiểu cơ chế hoạt động của mysql2 pool kết nối XAMPP.
2. **Bước 2**: Lập trình file toán học `src/utils/vectorMath.js` tính toán Cosine Similarity thủ công.
3. **Bước 3**: Viết code tích hợp Claude SDK vào `src/controllers/chatController.js`, bọc kỹ khối Prompt nghiêm ngặt với tham số `temperature: 0`.
4. **Bước 4**: Tạo tệp kiểm thử độc lập, gọi API bẫy AI với câu hỏi lạc đề, kiểm tra kết quả trả về bắt buộc phải khớp với câu từ chối mặc định.

## 3. Checklist kiểm tra lại trước khi hoàn thành
- [ ] 100% các câu hỏi nằm ngoài phạm vi tài liệu training đều bị AI Agent từ chối trả lời thành công.
- [ ] Không sử dụng bất kỳ câu lệnh nạp thư viện PostgreSQL nào.
