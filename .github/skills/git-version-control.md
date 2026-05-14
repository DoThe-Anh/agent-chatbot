# Skill: git-version-control
**Description**: Chỉ thị tự động hóa quy trình quản lý phiên bản Git, bảo mật mã nguồn và phân tách môi trường kiểm thử (dev) với môi trường sản phẩm (main) trên hệ điều hành Windows.

## 1. Biến cấu trúc dự án (Context Variables)
- **Nhánh sản phẩm (Production)**: `main`
- **Nhánh phát triển (Development)**: `dev`
- **Tiền tố nhánh tính năng (Feature branch)**: `feat/` hoặc `fix/`
- **Tệp loại trừ bắt buộc**: `.env`, `node_modules/` (khai báo tại `./.gitignore`)

## 2. Quy định nghiêm ngặt cho AI (Strict Rules)
- **Cấm gộp lệnh**: Trên môi trường Windows PowerShell, KHÔNG ĐƯỢC sử dụng toán tử `&&`. Tách toàn bộ các câu lệnh thành các dòng riêng biệt.
- **Vùng cấm commit**: Tuyệt đối không được thực hiện lệnh `git commit` trực tiếp trên nhánh `main`. 
- **Chuẩn hóa thông điệp**: Lời nhắn commit (`git commit -m`) bắt buộc viết bằng tiếng Việt không dấu (hoặc tiếng Anh) theo chuẩn Conventional Commits. Không dùng ký tự có dấu.

## 3. Quy trình thực thi tự động (Automated Workflow)

### Bước 1: Đồng bộ và Khởi tạo không gian làm việc
Khi nhận yêu cầu phát triển tính năng hoặc sửa lỗi, AI Agent phải thực hiện chuỗi lệnh sau để chuẩn bị nhánh mới từ `dev`:

git checkout dev
git pull origin dev
git checkout -b feat/chatbot-mysql-core

### Bước 2: Quét bảo mật trước khi đóng gói
Trước khi chạy `git add`, AI Agent phải mở và kiểm tra tệp `./.gitignore` ở thư mục gốc. 
- Nếu thiếu `.env` hoặc `node_modules/`, AI phải tự động điền thêm vào trước rồi mới tiếp tục.

### Bước 3: Đóng gói và Đẩy lên môi trường Kiểm thử
Sau khi viết code tính năng hoàn tất và vượt qua các bài test local, thực hiện chuỗi lệnh:

git status
git add .
git commit -m "feat(rag): tich hop thuat toan cosine similarity cho mysql xampp"
git push origin feat/chatbot-mysql-core


### Bước 4: Phát hành sản phẩm lên nhánh Main
Chỉ khi có chỉ thị xác nhận tính năng đã chạy ổn định 100% trên nhánh `dev`, AI Agent mới được phép chạy chuỗi lệnh gộp sang `main`:

git checkout main
git pull origin main
git merge dev
git push origin main

## 4. Checklist kiểm tra tự động trước khi kết thúc tác vụ
- [ ] Lệnh `git branch --show-current` xác nhận không nằm trên nhánh `main` khi đang code tính năng.
- [ ] Tệp `.env` chưa từng bị đưa vào vùng theo dõi của Git (`git status` không hiển thị `.env`).
- [ ] Lời nhắn commit hoàn toàn là tiếng Việt không dấu.
