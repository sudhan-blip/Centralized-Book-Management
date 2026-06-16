const express = require('express');
const router = express.Router();
const faqController = require('../controllers/faqController');
const { auth } = require('../middleware/auth');

// Public routes
router.get('/', faqController.getFaqs);
router.get('/:id', faqController.getFaq);

// Protected routes
router.post('/', auth, faqController.createFaq);
router.put('/:id', auth, faqController.updateFaq);
router.delete('/:id', auth, faqController.deleteFaq);

module.exports = router;