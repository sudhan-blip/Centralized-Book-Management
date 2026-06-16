const { College, Department } = require('../models');

// @desc    Get all colleges
// @route   GET /api/colleges
exports.getColleges = async (req, res) => {
  try {
    const colleges = await College.findAll({
      include: [{ model: Department, as: 'departments' }],
      order: [['name', 'ASC']],
    });
    res.json({ colleges });
  } catch (error) {
    console.error('Get colleges error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single college
// @route   GET /api/colleges/:id
exports.getCollege = async (req, res) => {
  try {
    const college = await College.findByPk(req.params.id, {
      include: [{ model: Department, as: 'departments' }],
    });
    if (!college) {
      return res.status(404).json({ message: 'College not found' });
    }
    res.json({ college });
  } catch (error) {
    console.error('Get college error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a college
// @route   POST /api/colleges
exports.createCollege = async (req, res) => {
  try {
    const { name } = req.body;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    const college = await College.create({ name, slug });
    res.status(201).json({ college });
  } catch (error) {
    console.error('Create college error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a college
// @route   PUT /api/colleges/:id
exports.updateCollege = async (req, res) => {
  try {
    const college = await College.findByPk(req.params.id);
    if (!college) {
      return res.status(404).json({ message: 'College not found' });
    }

    const { name } = req.body;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    await college.update({ name, slug });
    res.json({ college });
  } catch (error) {
    console.error('Update college error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a college
// @route   DELETE /api/colleges/:id
exports.deleteCollege = async (req, res) => {
  try {
    const college = await College.findByPk(req.params.id);
    if (!college) {
      return res.status(404).json({ message: 'College not found' });
    }

    await college.destroy();
    res.json({ message: 'College deleted successfully' });
  } catch (error) {
    console.error('Delete college error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};