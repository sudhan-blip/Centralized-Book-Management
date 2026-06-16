-- CLMS - Centralized Library Management System
-- Database Schema
-- MySQL 8.0+

CREATE DATABASE IF NOT EXISTS clms_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE clms_db;

-- ============================================
-- COLLEGES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS colleges (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL UNIQUE,
    slug VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- DEPARTMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS departments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    college_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (college_id) REFERENCES colleges(id) ON DELETE CASCADE,
    UNIQUE KEY unique_department (college_id, slug)
) ENGINE=InnoDB;

-- ============================================
-- CATEGORIES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    department_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE CASCADE,
    UNIQUE KEY unique_category (department_id, slug)
) ENGINE=InnoDB;

-- ============================================
-- LOCATIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS locations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    rack_no VARCHAR(50) NOT NULL,
    column_no VARCHAR(50) NOT NULL,
    row_no VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_location (rack_no, column_no, row_no)
) ENGINE=InnoDB;

-- ============================================
-- BOOKS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS books (
    id INT PRIMARY KEY AUTO_INCREMENT,
    category_id INT NOT NULL,
    title VARCHAR(500) NOT NULL,
    author VARCHAR(500) NOT NULL,
    publisher VARCHAR(500),
    edition VARCHAR(100),
    isbn VARCHAR(20) UNIQUE,
    cost DECIMAL(10, 2),
    purchase_date DATE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    INDEX idx_books_title (title(255)),
    INDEX idx_books_author (author(255)),
    INDEX idx_books_isbn (isbn),
    INDEX idx_books_publisher (publisher(255))
) ENGINE=InnoDB;

-- ============================================
-- BOOK COPIES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS book_copies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    book_id INT NOT NULL,
    accession_number VARCHAR(50) NOT NULL UNIQUE,
    location_id INT,
    status ENUM('available', 'issued', 'maintenance', 'lost') DEFAULT 'available',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE SET NULL,
    INDEX idx_accession (accession_number),
    INDEX idx_book_copies_status (status)
) ENGINE=InnoDB;

-- ============================================
-- FAQS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS faqs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FULLTEXT INDEX idx_faq_search (question, answer)
) ENGINE=InnoDB;

-- ============================================
-- ADMINS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS admins (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('super_admin', 'admin', 'librarian') DEFAULT 'admin',
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- SEED DATA
-- ============================================

-- Insert Colleges
INSERT INTO colleges (name, slug) VALUES
('Engineering College', 'engineering'),
('Arts & Science College', 'arts-science'),
('Nursing / Medical College', 'nursing-medical');

-- Insert Departments for Engineering College
INSERT INTO departments (college_id, name, slug) VALUES
(1, 'Computer Science & Engineering', 'cse'),
(1, 'Information Technology', 'it'),
(1, 'Electronics & Communication Engineering', 'ece'),
(1, 'Electrical & Electronics Engineering', 'eee'),
(1, 'Mechanical Engineering', 'mechanical'),
(1, 'Civil Engineering', 'civil');

-- Insert Departments for Arts & Science College
INSERT INTO departments (college_id, name, slug) VALUES
(2, 'English', 'english'),
(2, 'Mathematics', 'mathematics'),
(2, 'Commerce', 'commerce'),
(2, 'Physics', 'physics'),
(2, 'Chemistry', 'chemistry'),
(2, 'Botany', 'botany'),
(2, 'Zoology', 'zoology');

-- Insert Departments for Nursing / Medical College
INSERT INTO departments (college_id, name, slug) VALUES
(3, 'Anatomy', 'anatomy'),
(3, 'Physiology', 'physiology'),
(3, 'Nursing', 'nursing'),
(3, 'Pharmacology', 'pharmacology'),
(3, 'Pathology', 'pathology'),
(3, 'Microbiology', 'microbiology');

-- Insert Categories for CSE
INSERT INTO categories (department_id, name, slug) VALUES
(1, 'Programming Languages', 'programming'),
(1, 'Data Structures & Algorithms', 'dsa'),
(1, 'Database Systems', 'database'),
(1, 'Computer Networks', 'networking'),
(1, 'Artificial Intelligence', 'ai'),
(1, 'Software Engineering', 'software-engineering');

-- Insert Categories for IT
INSERT INTO categories (department_id, name, slug) VALUES
(2, 'Web Development', 'web-development'),
(2, 'Cybersecurity', 'cybersecurity'),
(2, 'Cloud Computing', 'cloud-computing'),
(2, 'Data Science', 'data-science');

-- Insert Categories for ECE
INSERT INTO categories (department_id, name, slug) VALUES
(3, 'Digital Electronics', 'digital-electronics'),
(3, 'Communication Systems', 'communication'),
(3, 'VLSI Design', 'vlsi'),
(3, 'Embedded Systems', 'embedded');

-- Insert Categories for Mechanical
INSERT INTO categories (department_id, name, slug) VALUES
(5, 'Thermodynamics', 'thermodynamics'),
(5, 'Fluid Mechanics', 'fluid-mechanics'),
(5, 'Manufacturing', 'manufacturing'),
(5, 'Machine Design', 'machine-design');

-- Insert Categories for English
INSERT INTO categories (department_id, name, slug) VALUES
(8, 'Literature', 'literature'),
(8, 'Grammar & Composition', 'grammar'),
(8, 'Linguistics', 'linguistics');

-- Insert Categories for Nursing
INSERT INTO categories (department_id, name, slug) VALUES
(16, 'Medical Science', 'medical-science'),
(16, 'Patient Care', 'patient-care'),
(16, 'Pharmacology', 'pharmacology');

-- Insert Categories for Anatomy
INSERT INTO categories (department_id, name, slug) VALUES
(14, 'Human Anatomy', 'human-anatomy'),
(14, 'Histology', 'histology');

-- Insert some locations
INSERT INTO locations (rack_no, column_no, row_no, description) VALUES
('1', 'A', '1', 'Engineering - CSE Section'),
('1', 'A', '2', 'Engineering - CSE Section'),
('1', 'B', '1', 'Engineering - IT Section'),
('1', 'C', '1', 'Engineering - ECE Section'),
('2', 'A', '1', 'Engineering - Mechanical Section'),
('2', 'B', '1', 'Engineering - Civil Section'),
('3', 'A', '1', 'Arts & Science - Literature Section'),
('3', 'B', '1', 'Arts & Science - Science Section'),
('4', 'A', '1', 'Medical - Anatomy Section'),
('4', 'B', '1', 'Medical - Nursing Section');

-- Insert default admin (password: admin123)
INSERT INTO admins (name, email, password, role) VALUES
('Super Admin', 'admin@clms.edu', '$2a$10$vEskNMZruloKfR31DSWi0eOjp83g54.V5XUm5e8gbELNu8ii1zbHu', 'super_admin');

-- Insert sample FAQ
INSERT INTO faqs (question, answer, sort_order) VALUES
('How can I search for a book?', 'You can search for books using the search bar on the homepage. You can search by book title, author name, publisher, ISBN number, or accession number. You can also filter by college, department, and category.', 1),
('How do I find a book\'s location in the library?', 'Each book copy has a specific location assigned (Rack, Column, Row). You can find this information on the book details page. For example, "Rack 4 • Column C • Row 3" means you can find the book on Rack 4, in Column C, at Row 3.', 2),
('What information is available for each book?', 'For each book, you can view the title, author, publisher, edition, ISBN, cost, purchase date, total copies available, and the exact location of each copy in the library.', 3),
('Can I access the library from any college?', 'Yes! The library is centralized and serves all colleges. You can search for books from any department across all colleges from this single portal.', 4),
('How do I know if a book is available?', 'The book details page shows the total number of copies and how many are currently available. Each copy also shows its current status.', 5),
('Who can use this library system?', 'All students, faculty, and staff members from all affiliated colleges can use this centralized library management system to discover and locate books.', 6);