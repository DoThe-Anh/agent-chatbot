# Skill: vector-db-tenant-isolation
**Description**: Thiết kế cơ sở dữ liệu quan hệ MySQL (XAMPP) hỗ trợ lưu trữ biệt lập dữ liệu huấn luyện (Multi-tenant) kết hợp giải thuật so sánh không gian Vector bằng mã nguồn JavaScript.

## 1. Quy định chung (Rules)
- **Ràng buộc dữ liệu**: Bảng lưu trữ bắt buộc phải chứa trường chỉ mục mang tên `project_id` để cô lập hoàn toàn tài liệu giữa các dự án đối tác.
- **Định dạng Vector**: Vì MySQL thô không có kiểu dữ liệu VECTOR, mảng số Vector (1024 chiều) bắt buộc phải chuyển đổi thành chuỗi JSON String và lưu vào cột kiểu dữ liệu `LONGTEXT` mang tên `vector_string`.

## 2. Các bước thực hiện (Workflow)
1. **Bước 1**: Tạo bảng lưu trữ tài liệu đã được băm nhỏ đi kèm cột lưu chuỗi vector và chỉ mục lọc dự án trong phpMyAdmin:
   ```sql
   CREATE TABLE document_chunks (
       id INT AUTO_INCREMENT PRIMARY KEY,
       project_id VARCHAR(100) NOT NULL,
       text_content TEXT NOT NULL,
       vector_string LONGTEXT NOT NULL, 
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       INDEX idx_project_id (project_id)
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
   ```
2. **Bước 2**: Khi có dữ liệu mới, tầng Controller/Service thực hiện mã hóa mảng số thành chuỗi bằng lệnh `JSON.stringify(vectorArray)` trước khi nạp vào câu lệnh `INSERT`.
3. **Bước 3**: Xây dựng câu lệnh tìm kiếm trong tầng Service, luôn ép điều kiện lọc dự án `WHERE project_id = ?` để bốc dữ liệu thô lên bộ nhớ RAM, sau đó mới dùng hàm tính toán `cosineSimilarity` để tìm Top 3.

## 3. Ví dụ thực tế trong dự án (Examples)
- **Sai (Tránh làm thế này)**: Sử dụng kiểu dữ liệu `VECTOR` hoặc cú pháp khoảng cách `<=>` của PostgreSQL trong câu lệnh query của thư viện `mysql2`.
- **Đúng (Nên làm thế này)**:
  ```javascript
  const [rows] = await db.query(
      'SELECT text_content, vector_string FROM document_chunks WHERE project_id = ?',
      [projectId]
  );
  ```

## 4. Checklist kiểm tra lại trước khi hoàn thành
- [ ] Cột `project_id` trong MySQL đã được cấu hình chỉ mục `INDEX` để tối ưu tốc độ phân tách dữ liệu (Multi-tenancy).
- [ ] File mã nguồn kết nối `src/config/database.js` sử dụng đúng thư viện `mysql2/promise` kết nối về cổng XAMPP (mặc định Port 3306).
