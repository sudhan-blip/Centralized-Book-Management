const { Book, BookCopy, Department, Category, Faq, College } = require('../models');
const { Op, Sequelize } = require('sequelize');

exports.getDashboard = async (req, res) => {
  try {
    const totalBooks = await Book.count();
    const totalCopies = await BookCopy.count();
    const totalDepartments = await Department.count();
    const totalCategories = await Category.count();
    const totalColleges = await College.count();
    const totalFaqs = await Faq.count();

    const availableCopies = await BookCopy.count({ where: { status: 'available' } });
    const issuedCopies = await BookCopy.count({ where: { status: 'issued' } });

    const recentBooks = await Book.findAll({
      include: [
        {
          model: Category,
          as: 'category',
          attributes: ['name'],
        },
      ],
      order: [['created_at', 'DESC']],
      limit: 5,
      attributes: ['id', 'title', 'author', 'isbn', 'created_at'],
    });

    const booksByDepartment = await Book.findAll({
      attributes: [
        [Sequelize.literal('`category->department`.`name`'), 'department_name'],
        [Sequelize.fn('COUNT', Sequelize.col('Book.id')), 'count'],
      ],
      include: [
        {
          model: Category,
          as: 'category',
          attributes: [],
          include: [
            {
              model: Department,
              as: 'department',
              attributes: [],
            },
          ],
        },
      ],
      group: ['category.department_id'],
      raw: true,
    });

    res.json({
      stats: {
        totalBooks,
        totalCopies,
        totalDepartments,
        totalCategories,
        totalColleges,
        totalFaqs,
        availableCopies,
        issuedCopies,
      },
      recentBooks,
      booksByDepartment,
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};