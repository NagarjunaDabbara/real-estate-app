const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true // Removes extra spaces from the beginning and end
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price']
  },
  address: {
    type: String,
    required: [true, 'Please add an address']
  },
  propertyType: {
    type: String,
    enum: ['House', 'Apartment', 'Condo'], // Only these three are allowed
    default: 'House'
  },
  createdAt: {
    type: Date,
    default: Date.now // Automatically sets the time when created
  }
});

// Export the model so we can use it in our controllers
module.exports = mongoose.model('Property', propertySchema);