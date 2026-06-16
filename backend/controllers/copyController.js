const { BookCopy, Book, Location } = require('../models');

// @desc    Get all copies for a book
// @route   GET /api/books/:bookId/copies
exports.getCopies = async (req, res) => {
  try {
    const copies = await BookCopy.findAll({
      where: { book_id: req.params.bookId },
      include: [{ model: Location, as: 'location' }],
      order: [['accession_number', 'ASC']],
    });
    res.json({ copies });
  } catch (error) {
    console.error('Get copies error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create copies for a book
// @route   POST /api/books/:bookId/copies
exports.createCopy = async (req, res) => {
  try {
    const { bookId } = req.params;
    const { accession_number, location_id, status } = req.body;

    const book = await Book.findByPk(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const copy = await BookCopy.create({
      book_id: bookId,
      accession_number,
      location_id: location_id || null,
      status: status || 'available',
    });

    const fullCopy = await BookCopy.findByPk(copy.id, {
      include: [{ model: Location, as: 'location' }],
    });

    res.status(201).json({ copy: fullCopy });
  } catch (error) {
    console.error('Create copy error:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Accession number already exists' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a copy
// @route   PUT /api/copies/:id
exports.updateCopy = async (req, res) => {
  try {
    const copy = await BookCopy.findByPk(req.params.id);
    if (!copy) {
      return res.status(404).json({ message: 'Copy not found' });
    }

    const { accession_number, location_id, status } = req.body;
    await copy.update({
      accession_number: accession_number || copy.accession_number,
      location_id: location_id !== undefined ? location_id : copy.location_id,
      status: status || copy.status,
    });

    const updatedCopy = await BookCopy.findByPk(copy.id, {
      include: [{ model: Location, as: 'location' }],
    });

    res.json({ copy: updatedCopy });
  } catch (error) {
    console.error('Update copy error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a copy
// @route   DELETE /api/copies/:id
exports.deleteCopy = async (req, res) => {
  try {
    const copy = await BookCopy.findByPk(req.params.id);
    if (!copy) {
      return res.status(404).json({ message: 'Copy not found' });
    }

    await copy.destroy();
    res.json({ message: 'Copy deleted successfully' });
  } catch (error) {
    console.error('Delete copy error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Bulk create copies
// @route   POST /api/books/:bookId/copies/bulk
exports.bulkCreateCopies = async (req, res) => {
  try {
    const { bookId } = req.params;
    const { copies } = req.body;

    const book = await Book.findByPk(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const createdCopies = [];
    for (const copyData of copies) {
      const copy = await BookCopy.create({
        book_id: bookId,
        accession_number: copyData.accession_number,
        location_id: copyData.location_id || null,
        status: 'available',
      });
      createdCopies.push(copy);
    }

    const fullCopies = await BookCopy.findAll({
      where: { book_id: bookId },
      include: [{ model: Location, as: 'location' }],
      order: [['accession_number', 'ASC']],
    });

    res.status(201).json({ copies: fullCopies });
  } catch (error) {
    console.error('Bulk create copies error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};