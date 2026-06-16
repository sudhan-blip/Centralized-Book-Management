const { Department, College, Category } = require('../models');

exports.getDepartments = async (req, res) => {
  try {
    const whereClause = {};
    if (req.query.college_id) whereClause.college_id = req.query.college_id;

    const departments = await Department.findAll({
      where: whereClause,
      include: [
        { model: College, as: 'college' },
        { model: Category, as: 'categories' },
      ],
      order: [['name', 'ASC']],
    });
    res.json({ departments });
  } catch (error) {
    console.error('Get departments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDepartment = async (req, res) => {
  try {
    const department = await Department.findByPk(req.params.id, {
      include: [
        { model: College, as: 'college' },
        { model: Category, as: 'categories' },
      ],
    });
    if (!department) return res.status(404).json({ message: 'Department not found' });
    res.json({ department });
  } catch (error) {
    console.error('Get department error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createDepartment = async (req, res) => {
  try {
    const { name, college_id } = req.body;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const department = await Department.create({ name, slug, college_id });
    res.status(201).json({ department });
  } catch (error) {
    console.error('Create department error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateDepartment = async (req, res) => {
  try {
    const department = await Department.findByPk(req.params.id);
    if (!department) return res.status(404).json({ message: 'Department not found' });

    const { name, college_id } = req.body;
    const slug = name ? name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : department.slug;
    
    await department.update({ name: name || department.name, slug, college_id: college_id || department.college_id });
    res.json({ department });
  } catch (error) {
    console.error('Update department error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findByPk(req.params.id);
    if (!department) return res.status(404).json({ message: 'Department not found' });
    await department.destroy();
    res.json({ message: 'Department deleted successfully' });
  } catch (error) {
    console.error('Delete department error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};