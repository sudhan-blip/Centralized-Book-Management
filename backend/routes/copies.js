const express = require('express');
const router = express.Router();
const copyController = require('../controllers/copyController');
const { auth } = require('../middleware/auth');

// All routes are protected
router.get('/book/:bookId', auth, copyController.getCopies);
router.post('/book/:bookId', auth, copyController.createCopy);
router.post('/book/:bookId/bulk', auth, copyController.bulkCreateCopies);
router.put('/:id', auth, copyController.updateCopy);
router.delete('/:id', auth, copyController.deleteCopy);

module.exports = router;