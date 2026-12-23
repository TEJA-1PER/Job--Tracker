// backend/controllers/jobController.js
const Job = require('../models/Job');

/**
 * Retrieve all jobs.
 * Returns 200 OK with an array of job documents.
 */
async function getAllJobs(req, res) {
  try {
    const jobs = await Job.find();
    res.status(200).json(jobs);
  } catch (error) {
    console.error('Error fetching all jobs:', error);
    res.status(500).json({ error: 'Failed to retrieve jobs' });
  }
}

/**
 * Create a new job.
 * Expects JSON body matching the Job model fields.
 * Returns 201 Created on success, 500 with an error message on failure.
 */
async function createJob(req, res) {
  try {
    const jobData = req.body || {};
    const job = new Job(jobData);
    const savedJob = await job.save();
    res.status(201).json(savedJob);
  } catch (error) {
    console.error('Error creating job:', error);
    res.status(500).json({ error: 'Failed to create job' });
  }
}

/**
 * Get a single job by its ID.
 * Returns 200 OK with the job document, 404 with "Job not found"
 * if the job does not exist, 500 on other errors.
 */
async function getJob(req, res) {
  try {
    const { id } = req.params;
    const job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.status(200).json(job);
  } catch (error) {
    console.error('Error fetching job:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * Update a job by its ID.
 * Uses findByIdAndUpdate with { new: true, runValidators: true }.
 * Returns 200 OK with the updated job, 404 with "Job not found"
 * if not found, 500 on other errors.
 */
async function updateJob(req, res) {
  try {
    const { id } = req.params;
    const updateData = req.body;
        let job = await Job.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.status(200).json(job);
  } catch (error) {
    console.error('Error updating job:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * Delete a job by its ID.
 * Returns 200 OK with `{ success: true }`, 404 with "Job not found"
 * if not found, 500 on other errors.
 */
async function deleteJob(req, res) {
  try {
    const { id } = req.params;
    const deleted = await Job.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error deleting job:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

// Export the five async functions so they can be imported elsewhere
module.exports = { getAllJobs, createJob, getJob, updateJob, deleteJob };