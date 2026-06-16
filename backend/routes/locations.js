const express = require('express');
const router = express.Router();
const locationController = require('../controllers/locationController');
const { auth } = require('../middleware/auth');

// Public routes
router.get('/', locationController.getLocations);
router.get('/:id', locationController.getLocation);

// Protected routes
router.post('/', auth, locationController.createLocation);
router.put('/:id', auth, locationController.updateLocation);
router.delete('/:id', auth, locationController.deleteLocation);

module.exports = router;