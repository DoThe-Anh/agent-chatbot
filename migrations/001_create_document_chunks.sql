-- Bảng lưu chunk tài liệu đã được nhúng vector (multi-tenant theo project_id).
-- MySQL không có kiểu VECTOR gốc nên vector 1024 chiều được serialize JSON
-- và lưu vào cột LONGTEXT. Việc tính cosine similarity thực hiện tại tầng app.

CREATE TABLE IF NOT EXISTS document_chunks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id VARCHAR(100) NOT NULL,
    text_content TEXT NOT NULL,
    vector_string LONGTEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_project_id (project_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
