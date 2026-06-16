const College = require('./College');
const Department = require('./Department');
const Category = require('./Category');
const Book = require('./Book');
const BookCopy = require('./BookCopy');
const Location = require('./Location');
const Faq = require('./Faq');
const Admin = require('./Admin');

// College -> Department
College.hasMany(Department, { foreignKey: 'college_id', as: 'departments' });
Department.belongsTo(College, { foreignKey: 'college_id', as: 'college' });

// Department -> Category
Department.hasMany(Category, { foreignKey: 'department_id', as: 'categories' });
Category.belongsTo(Department, { foreignKey: 'department_id', as: 'department' });

// Category -> Book
Category.hasMany(Book, { foreignKey: 'category_id', as: 'books' });
Book.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });

// Book -> BookCopy
Book.hasMany(BookCopy, { foreignKey: 'book_id', as: 'copies' });
BookCopy.belongsTo(Book, { foreignKey: 'book_id', as: 'book' });

// Location -> BookCopy
Location.hasMany(BookCopy, { foreignKey: 'location_id', as: 'copies' });
BookCopy.belongsTo(Location, { foreignKey: 'location_id', as: 'location' });

module.exports = {
  College,
  Department,
  Category,
  Book,
  BookCopy,
  Location,
  Faq,
  Admin,
};