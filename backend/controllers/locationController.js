const { Location } = require('../models');

// @desc    Get all locations
// @route   GET /api/locations
exports.getLocations = async (req, res) => {
  try {
    const locations = await Location.findAll({
      order: [
        ['rack_no', 'ASC'],
        ['column_no', 'ASC'],
        ['row_no', 'ASC'],
      ],
    });
    res.json({ locations });
  } catch (error) {
    console.error('Get locations error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single location
// @route   GET /api/locations/:id
exports.getLocation = async (req, res) => {
  try {
    const location = await Location.findByPk(req.params.id);
    if (!location) {
      return res.status(404).json({ message: 'Location not found' });
    }
    res.json({ location });
  } catch (error) {
    console.error('Get location error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a location
// @route   POST /api/locations
exports.createLocation = async (req, res) => {
  try {
    const { rack_no, column_no, row_no, description } = req.body;

    const existing = await Location.findOne({ where: { rack_no, column_no, row_no } });
    if (existing) {
      return res.status(400).json({ message: 'Location already exists' });
    }

    const location = await Location.create({ rack_no, column_no, row_no, description });
    res.status(201).json({ location });
  } catch (error) {
    console.error('Create location error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a location
// @route   PUT /api/locations/:id
exports.updateLocation = async (req, res) => {
  try {
    const location = await Location.findByPk(req.params.id);
    if (!location) {
      return res.status(404).json({ message: 'Location not found' });
    }

    const { rack_no, column_no, row_no, description } = req.body;
    await location.update({
      rack_no: rack_no || location.rack_no,
      column_no: column_no || location.column_no,
      row_no: row_no || location.row_no,
      description: description !== undefined ? description : location.description,
    });

    res.json({ location });
  } catch (error) {
    console.error('Update location error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a location
// @route   DELETE /api/locations/:id
exports.deleteLocation = async (req, res) => {
  try {
    const location = await Location.findByPk(req.params.id);
    if (!location) {
      return res.status(404).json({ message: 'Location not found' });
    }

    await location.destroy();
    res.json({ message: 'Location deleted successfully' });
  } catch (error) {
    console.error('Delete location error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};