const express = require('express');
const router = express.Router();
const collegeController = require('../controllers/collegeController');
const { auth } = require('../middleware/auth');

router.get('/', collegeController.getColleges);
router.get('/:id', collegeController.getCollege);
router.post('/', auth, collegeController.createCollege);
router.put('/:id', auth, collegeController.updateCollege);
router.delete('/:id', auth, collegeController.deleteCollege);

module.exports = router;