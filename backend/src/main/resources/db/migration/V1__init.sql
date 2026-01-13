-- Initial schema for OA Leave demo

CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  full_name VARCHAR(200),
  role VARCHAR(50),
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE leave_requests (
  id BIGSERIAL PRIMARY KEY,
  requester_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  reason TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE approvals (
  id BIGSERIAL PRIMARY KEY,
  leave_request_id BIGINT REFERENCES leave_requests(id) ON DELETE CASCADE,
  approver_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  approved BOOLEAN,
  comment TEXT,
  acted_at TIMESTAMP DEFAULT now()
);

CREATE TABLE files (
  id BIGSERIAL PRIMARY KEY,
  leave_request_id BIGINT REFERENCES leave_requests(id) ON DELETE CASCADE,
  filename VARCHAR(255),
  content_type VARCHAR(100),
  uploaded_at TIMESTAMP DEFAULT now()
);

-- Seed demo users (passwords are plaintext for demo; TODO: hash in production)
INSERT INTO users (username, password, full_name, role) VALUES
('alice', 'password', 'Alice Doe', 'USER'),
('bob', 'password', 'Bob Admin', 'ADMIN');
