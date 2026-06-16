const bcrypt = require('bcryptjs');
const { College, Department, Category, Book, BookCopy, Location, Faq, Admin } = require('../models');

const seedDatabase = async () => {
  try {
    // Check if data already exists
    const collegeCount = await College.count();
    if (collegeCount > 0) {
      console.log('✅ Database already seeded');
      return;
    }

    console.log('🌱 Seeding database...');

    // Create Colleges
    const colleges = await College.bulkCreate([
      { name: 'Engineering College', slug: 'engineering' },
      { name: 'Arts & Science College', slug: 'arts-science' },
      { name: 'Nursing / Medical College', slug: 'nursing-medical' },
    ]);

    // Create Departments
    const departments = await Department.bulkCreate([
      { college_id: 1, name: 'Computer Science & Engineering', slug: 'cse' },
      { college_id: 1, name: 'Information Technology', slug: 'it' },
      { college_id: 1, name: 'Electronics & Communication Engineering', slug: 'ece' },
      { college_id: 1, name: 'Electrical & Electronics Engineering', slug: 'eee' },
      { college_id: 1, name: 'Mechanical Engineering', slug: 'mechanical' },
      { college_id: 1, name: 'Civil Engineering', slug: 'civil' },
      { college_id: 2, name: 'English', slug: 'english' },
      { college_id: 2, name: 'Mathematics', slug: 'mathematics' },
      { college_id: 2, name: 'Commerce', slug: 'commerce' },
      { college_id: 2, name: 'Physics', slug: 'physics' },
      { college_id: 2, name: 'Chemistry', slug: 'chemistry' },
      { college_id: 2, name: 'Botany', slug: 'botany' },
      { college_id: 2, name: 'Zoology', slug: 'zoology' },
      { college_id: 3, name: 'Anatomy', slug: 'anatomy' },
      { college_id: 3, name: 'Physiology', slug: 'physiology' },
      { college_id: 3, name: 'Nursing', slug: 'nursing' },
      { college_id: 3, name: 'Pharmacology', slug: 'pharmacology' },
      { college_id: 3, name: 'Pathology', slug: 'pathology' },
      { college_id: 3, name: 'Microbiology', slug: 'microbiology' },
    ]);

    // Create Categories
    await Category.bulkCreate([
      { department_id: 1, name: 'Programming Languages', slug: 'programming' },
      { department_id: 1, name: 'Data Structures & Algorithms', slug: 'dsa' },
      { department_id: 1, name: 'Database Systems', slug: 'database' },
      { department_id: 1, name: 'Computer Networks', slug: 'networking' },
      { department_id: 1, name: 'Artificial Intelligence', slug: 'ai' },
      { department_id: 1, name: 'Software Engineering', slug: 'software-engineering' },
      { department_id: 2, name: 'Web Development', slug: 'web-development' },
      { department_id: 2, name: 'Cybersecurity', slug: 'cybersecurity' },
      { department_id: 2, name: 'Cloud Computing', slug: 'cloud-computing' },
      { department_id: 2, name: 'Data Science', slug: 'data-science' },
      { department_id: 3, name: 'Digital Electronics', slug: 'digital-electronics' },
      { department_id: 3, name: 'Communication Systems', slug: 'communication' },
      { department_id: 3, name: 'VLSI Design', slug: 'vlsi' },
      { department_id: 3, name: 'Embedded Systems', slug: 'embedded' },
      { department_id: 5, name: 'Thermodynamics', slug: 'thermodynamics' },
      { department_id: 5, name: 'Fluid Mechanics', slug: 'fluid-mechanics' },
      { department_id: 5, name: 'Manufacturing', slug: 'manufacturing' },
      { department_id: 5, name: 'Machine Design', slug: 'machine-design' },
      { department_id: 8, name: 'Literature', slug: 'literature' },
      { department_id: 8, name: 'Grammar & Composition', slug: 'grammar' },
      { department_id: 8, name: 'Linguistics', slug: 'linguistics' },
      { department_id: 16, name: 'Medical Science', slug: 'medical-science' },
      { department_id: 16, name: 'Patient Care', slug: 'patient-care' },
      { department_id: 16, name: 'Pharmacology', slug: 'pharmacology-2' },
      { department_id: 14, name: 'Human Anatomy', slug: 'human-anatomy' },
      { department_id: 14, name: 'Histology', slug: 'histology' },
    ]);

    // Create Locations
    await Location.bulkCreate([
      { rack_no: '1', column_no: 'A', row_no: '1', description: 'Engineering - CSE Section' },
      { rack_no: '1', column_no: 'A', row_no: '2', description: 'Engineering - CSE Section' },
      { rack_no: '1', column_no: 'B', row_no: '1', description: 'Engineering - IT Section' },
      { rack_no: '1', column_no: 'C', row_no: '1', description: 'Engineering - ECE Section' },
      { rack_no: '2', column_no: 'A', row_no: '1', description: 'Engineering - Mechanical Section' },
      { rack_no: '2', column_no: 'B', row_no: '1', description: 'Engineering - Civil Section' },
      { rack_no: '3', column_no: 'A', row_no: '1', description: 'Arts & Science - Literature Section' },
      { rack_no: '3', column_no: 'B', row_no: '1', description: 'Arts & Science - Science Section' },
      { rack_no: '4', column_no: 'A', row_no: '1', description: 'Medical - Anatomy Section' },
      { rack_no: '4', column_no: 'B', row_no: '1', description: 'Medical - Nursing Section' },
    ]);

    // Create Sample Books
    const sampleBooks = [
      { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', publisher: 'MIT Press', edition: '4th', isbn: '9780262046305', cost: 2500, purchase_date: '2024-01-15', description: 'A comprehensive textbook on algorithms and data structures.', category_id: 2 },
      { title: 'Clean Code', author: 'Robert C. Martin', publisher: 'Prentice Hall', edition: '1st', isbn: '9780132350884', cost: 1800, purchase_date: '2024-02-01', description: 'A handbook of agile software craftsmanship.', category_id: 6 },
      { title: 'The Art of Computer Programming', author: 'Donald E. Knuth', publisher: 'Addison-Wesley', edition: '3rd', isbn: '9780201896831', cost: 3500, purchase_date: '2024-01-20', description: 'The classic reference on algorithms and programming.', category_id: 1 },
      { title: 'Database System Concepts', author: 'Abraham Silberschatz', publisher: 'McGraw-Hill', edition: '7th', isbn: '9780078022159', cost: 2200, purchase_date: '2024-03-10', description: 'Fundamentals of database systems and design.', category_id: 3 },
      { title: 'Computer Networks', author: 'Andrew S. Tanenbaum', publisher: 'Pearson', edition: '6th', isbn: '9780136764056', cost: 2400, purchase_date: '2024-02-15', description: 'A top-down approach to computer networking.', category_id: 4 },
      { title: 'Artificial Intelligence: A Modern Approach', author: 'Stuart Russell', publisher: 'Pearson', edition: '4th', isbn: '9780134610993', cost: 2800, purchase_date: '2024-04-01', description: 'The leading textbook on artificial intelligence.', category_id: 5 },
      { title: 'Pride and Prejudice', author: 'Jane Austen', publisher: 'Penguin Classics', edition: 'Reprint', isbn: '9780141439518', cost: 450, purchase_date: '2024-01-05', description: 'A classic novel of manners and love.', category_id: 19 },
      { title: 'Shakespeare: The Complete Works', author: 'William Shakespeare', publisher: 'Oxford University Press', edition: '2nd', isbn: '9780199267170', cost: 1200, purchase_date: '2024-02-20', description: 'Complete collection of Shakespeare plays and sonnets.', category_id: 19 },
      { title: 'Human Anatomy: A Visual Guide', author: 'Dr. Alice Roberts', publisher: 'DK Publishing', edition: '3rd', isbn: '9780241504004', cost: 1600, purchase_date: '2024-03-15', description: 'Comprehensive guide to human anatomy with detailed illustrations.', category_id: 25 },
      { title: 'Nursing Fundamentals', author: 'Patricia A. Potter', publisher: 'Elsevier', edition: '10th', isbn: '9780323677783', cost: 3200, purchase_date: '2024-01-30', description: 'Essential principles and practices for nursing.', category_id: 22 },
    ];

    // Create books one by one to catch any issues
    for (const bookData of sampleBooks) {
      if (bookData.title) {
        try {
          await Book.create(bookData);
        } catch (err) {
          console.log(`Skipping book ${bookData.title}: ${err.message}`);
        }
      }
    }

    // Create Admin (password will be hashed automatically by model hook)
    await Admin.create({
      name: 'Super Admin',
      email: 'admin@clms.edu',
      password: 'admin123',
      role: 'super_admin',
    });

    // Create FAQs
    await Faq.bulkCreate([
      { question: 'How can I search for a book?', answer: 'You can search for books using the search bar on the homepage. You can search by book title, author name, publisher, ISBN number, or accession number. You can also filter by college, department, and category.', sort_order: 1 },
      { question: 'How do I find a book\'s location in the library?', answer: 'Each book copy has a specific location assigned (Rack, Column, Row). You can find this information on the book details page. For example, "Rack 4 • Column C • Row 3" means you can find the book on Rack 4, in Column C, at Row 3.', sort_order: 2 },
      { question: 'What information is available for each book?', answer: 'For each book, you can view the title, author, publisher, edition, ISBN, cost, purchase date, total copies available, and the exact location of each copy in the library.', sort_order: 3 },
      { question: 'Can I access the library from any college?', answer: 'Yes! The library is centralized and serves all colleges. You can search for books from any department across all colleges from this single portal.', sort_order: 4 },
      { question: 'How do I know if a book is available?', answer: 'The book details page shows the total number of copies and how many are currently available. Each copy also shows its current status.', sort_order: 5 },
      { question: 'Who can use this library system?', answer: 'All students, faculty, and staff members from all affiliated colleges can use this centralized library management system to discover and locate books.', sort_order: 6 },
    ]);

    console.log('✅ Database seeded successfully');
    console.log('👤 Admin login: admin@clms.edu / admin123');
  } catch (error) {
    console.error('❌ Seed error:', error.message);
  }
};

module.exports = seedDatabase;