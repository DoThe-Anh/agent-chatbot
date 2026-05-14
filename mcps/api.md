# Skill: agent-interface-mcp-api
**Description**: Chuẩn hóa giao tiếp API và giao thức Model Context Protocol (MCP) trên Node.js phục vụ kiến trúc chatbot nhúng giao diện Multi-tenant.

## 1. Quy định chung (Rules)
- **Chuẩn RESTful cho Multi-tenant**: Khai báo rõ ràng hai cổng API: `POST /api/v1/projects/:projectId/train` (Huấn luyện) và `POST /api/v1/projects/:projectId/chat` (Hỏi đáp).
- **Cấu hình static public**: Cho phép Express Server hiển thị file giao diện tĩnh `index.html` thông qua thư mục `public/`.

## 2. Các bước thực hiện (Workflow)
1. **Bước 1**: Xây dựng cấu trúc router nhận tham số động `:projectId` từ URL của Client gửi lên.
2. **Bước 2**: Cấu hình Middleware `cors()` mở để file HTML chạy độc lập ở các cổng khác nhau vẫn có thể bắn API gửi dữ liệu về Server một cách suôn sẻ.
3. **Bước 3**: Đóng gói phần nhận dữ liệu Training, bọc chuỗi văn bản nhận được qua hàm mã hóa chuỗi JSON trước khi đẩy xuống cơ sở dữ liệu.

## 3. Ví dụ thực tế trong dự án (Examples)
- **Đúng (Nên làm thế này - Khai báo cấu trúc Router chuẩn Express)**:
  ```javascript
  app.post('/api/v1/projects/:projectId/chat', chatController.handleChat);
  app.post('/api/v1/projects/:projectId/train', chatController.handleTrain);
  ```

## 4. Checklist kiểm tra lại trước khi hoàn thành
- [ ] Giao diện file `public/index.html` đã được gán cứng biến `PROJECT_ID` tương ứng với mã định danh trong Database để test luồng dữ liệu.
- [ ] API trả về đúng cấu trúc `{ reply: "nội dung" }` hoặc `{ success: true }`.
