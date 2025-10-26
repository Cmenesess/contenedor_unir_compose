CREATE DATABASE IF NOT EXISTS fintech;
USE fintech;

CREATE TABLE IF NOT EXISTS clients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100)
);

INSERT INTO clients (name, email) VALUES
('Juan Pérez', 'juan@example.com'),
('Ana Torres', 'ana@example.com');
