const mongoose = require('mongoose');

// Define the shape of a Job document
const jobSchema = new mongoose.Schema(
  {
    // Company name – required
    company: {
      type: String,
      required: true,
    },

    // Job title / position – required
    position: {
      type: String,
      required: true,
    },

    // Current stage of the application; must be one of the allowed values
    status: {
      type: String,
      enum: ['applied', 'interview', 'offer', 'rejected'],
      default: 'applied',
    },

    // Where the job is located (optional)
    location: {
      type: String,
    },

    // Type of employment; must be one of the allowed values (optional)
    jobType: {
      type: String,
      enum: ['full-time', 'part-time', 'remote', 'internship'],
    },

    // Salary amount (optional)
    salary: {
      type: Number,
    },

    // When the application was submitted; defaults to "now"
    appliedDate: {
      type: Date,
      default: Date.now,
    },

    // Free-form notes (optional)
    notes: {
      type: String,
    },
  },
  {
    // Automatically adds and maintains createdAt and updatedAt fields
    timestamps: true,
  }
);

// Create the model and export it so it can be used elsewhere
module.exports = mongoose.model('Job', jobSchema);