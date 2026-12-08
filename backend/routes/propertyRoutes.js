const express = require('express');
const router = express.Router();
const { 
  createProperty, 
  getProperties, 
  getPropertyById, 
  updateProperty, 
  deleteProperty 
} = require('../controllers/propertyController');
const { protect } = require('../middleware/authMiddleware'); // <-- Import middleware

// Public routes (anyone can view properties)
router.route('/')
  .get(getProperties);

router.route('/:id')
  .get(getPropertyById);

// Protected routes (must be logged in to create, edit, or delete)
// Notice we insert `protect` BEFORE the controller!
router.route('/')
  .post(protect, createProperty); 

router.route('/:id')
  .put(protect, updateProperty)
  .delete(protect, deleteProperty);

module.exports = router;