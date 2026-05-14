# Skill: chatbot-code-review-plugin
**Description**: Quy trình quét tự động dành cho Claude Code để kiểm tra chất lượng mã nguồn Node.js + MySQL, chống lộ API Key thô.

## 1. Quy định chung (Rules)
- **Tiêu chuẩn kiểm duyệt**: Bất kỳ file mã nguồn nào chứa chuỗi ký tự đại diện cho Khóa bí mật (như `sk-ant-...`) được viết trực tiếp vào code (Hardcode) thay vì gọi qua `process.env` đều phải bị đánh dấu cảnh báo thất bại.

## 2. Các bước thực hiện (Workflow)
1. **Bước 1**: Thực hiện lệnh duyệt qua toàn bộ danh sách các file nằm trong thư mục `src/`.
2. **Bước 2**: Kiểm tra cấu trúc các file Router, Controller, Service để đảm bảo code được chia nhỏ, không bị dồn cục logic tính toán vector vào file Route chính.
3. **Bước 3**: Xác nhận các khối lệnh gọi API ra ngoài hệ thống đều được bọc trong khối `try/catch` để tránh làm sập ứng dụng Node.js khi mạng gặp sự cố.

## 4. Checklist kiểm tra lại trước khi hoàn thành
- [ ] Không có file `.env` nào bị thêm nhầm vào danh sách commit của Git.
- [ ] Toàn bộ hàm kết nối sử dụng cơ chế đóng kết nối an toàn (Connection Pool Release).
