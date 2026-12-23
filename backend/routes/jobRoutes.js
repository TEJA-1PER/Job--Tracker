// backend/routes/jobRoutes.js
const express = require('express');
const router = express.Router();

// Import the five controller functions
const {
  getAllJobs,
  createJob,
  getJob,
  updateJob,
  deleteJob,
} = require('../controllers/jobController');

// GET /jobs            -> list all jobs
router.get('/', getAllJobs);

// POST /jobs           -> create a new job
router.post('/', createJob);

// GET /jobs/:id        -> get a single job by ID
router.get('/:id', getJob);

// PUT /jobs/:id        -> update a job by ID
router.put('/:id', updateJob);

// DELETE /jobs/:id     -> delete a job by ID
router.delete('/:id', deleteJob);

// Export the router so it can be mounted in app.js / server.js
module.exports = router;