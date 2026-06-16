const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const { auth } = require('../middleware/auth');

// Public routes
router.get('/search', bookController.searchBooks);
router.get('/recent', bookController.getRecentBooks);
router.get('/', bookController.getBooks);
router.get('/:id', bookController.getBook);

// Protected routes
router.post('/', auth, bookController.createBook);
router.put('/:id', auth, bookController.updateBook);
router.delete('/:id', auth, bookController.deleteBook);

module.exports = router;