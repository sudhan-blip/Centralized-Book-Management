const { Op } = require('sequelize');
const { Book, BookCopy, Category, Department, College, Location } = require('../models');

// @desc    Get all books with pagination
// @route   GET /api/books
exports.getBooks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const offset = (page - 1) * limit;

    const { count, rows: books } = await Book.findAndCountAll({
      include: [
        {
          model: Category,
          as: 'category',
          include: [
            {
              model: Department,
              as: 'department',
              include: [{ model: College, as: 'college' }],
            },
          ],
        },
        {
          model: BookCopy,
          as: 'copies',
          include: [{ model: Location, as: 'location' }],
        },
      ],
      order: [['created_at', 'DESC']],
      limit,
      offset,
    });

    res.json({
      books,
      total: count,
      page,
      pages: Math.ceil(count / limit),
    });
  } catch (error) {
    console.error('Get books error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single book
// @route   GET /api/books/:id
exports.getBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id, {
      include: [
        {
          model: Category,
          as: 'category',
          include: [
            {
              model: Department,
              as: 'department',
              include: [{ model: College, as: 'college' }],
            },
          ],
        },
        {
          model: BookCopy,
          as: 'copies',
          include: [{ model: Location, as: 'location' }],
        },
      ],
    });

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const totalCopies = book.copies ? book.copies.length : 0;
    const availableCopies = book.copies
      ? book.copies.filter((c) => c.status === 'available').length
      : 0;

    res.json({ book, totalCopies, availableCopies });
  } catch (error) {
    console.error('Get book error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a book
// @route   POST /api/books
exports.createBook = async (req, res) => {
  try {
    const { title, author, publisher, edition, isbn, cost, purchase_date, description, category_id } = req.body;

    const book = await Book.create({
      title,
      author,
      publisher,
      edition,
      isbn,
      cost,
      purchase_date,
      description,
      category_id,
    });

    res.status(201).json({ book });
  } catch (error) {
    console.error('Create book error:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'A book with this ISBN already exists' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a book
// @route   PUT /api/books/:id
exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const { title, author, publisher, edition, isbn, cost, purchase_date, description, category_id } = req.body;

    await book.update({
      title: title || book.title,
      author: author || book.author,
      publisher: publisher || book.publisher,
      edition: edition || book.edition,
      isbn: isbn || book.isbn,
      cost: cost || book.cost,
      purchase_date: purchase_date || book.purchase_date,
      description: description || book.description,
      category_id: category_id || book.category_id,
    });

    res.json({ book });
  } catch (error) {
    console.error('Update book error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a book
// @route   DELETE /api/books/:id
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    await book.destroy();
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    console.error('Delete book error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Search books
// @route   GET /api/books/search
exports.searchBooks = async (req, res) => {
  try {
    const { q, college_id, department_id, category_id, author, page = 1, limit = 12 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const whereClause = {};
    const includeClause = [
      {
        model: Category,
        as: 'category',
        include: [
          {
            model: Department,
            as: 'department',
            include: [{ model: College, as: 'college' }],
          },
        ],
      },
      {
        model: BookCopy,
        as: 'copies',
        include: [{ model: Location, as: 'location' }],
      },
    ];

    if (q) {
      whereClause[Op.or] = [
        { title: { [Op.like]: `%${q}%` } },
        { author: { [Op.like]: `%${q}%` } },
        { publisher: { [Op.like]: `%${q}%` } },
        { isbn: { [Op.like]: `%${q}%` } },
      ];
    }

    if (author) {
      whereClause.author = { [Op.like]: `%${author}%` };
    }

    if (category_id) {
      whereClause.category_id = category_id;
    }

    if (department_id) {
      includeClause[0].where = { department_id };
    }

    if (college_id) {
      includeClause[0].include[0].where = { college_id };
    }

    // Search by accession number
    if (q) {
      const copies = await BookCopy.findAll({
        where: { accession_number: { [Op.like]: `%${q}%` } },
      });
      if (copies.length > 0) {
        whereClause.id = { [Op.in]: copies.map((c) => c.book_id) };
        delete whereClause[Op.or];
      }
    }

    const { count, rows: books } = await Book.findAndCountAll({
      where: whereClause,
      include: includeClause,
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    res.json({
      books,
      total: count,
      page: parseInt(page),
      pages: Math.ceil(count / parseInt(limit)),
    });
  } catch (error) {
    console.error('Search books error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get recent books
// @route   GET /api/books/recent
exports.getRecentBooks = async (req, res) => {
  try {
    const books = await Book.findAll({
      include: [
        {
          model: Category,
          as: 'category',
          include: [
            {
              model: Department,
              as: 'department',
              include: [{ model: College, as: 'college' }],
            },
          ],
        },
      ],
      order: [['created_at', 'DESC']],
      limit: 8,
    });

    res.json({ books });
  } catch (error) {
    console.error('Get recent books error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};