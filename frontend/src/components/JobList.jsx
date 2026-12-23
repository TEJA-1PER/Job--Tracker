function JobList({ jobs, onStatusChange, onDelete }) {
  if (jobs.length === 0) {
    return <p className="empty">No jobs yet. Add your first application above.</p>;
  }

  return (
    <div className="job-list">
      {jobs.map((job) => (
        <div className="job-card" key={job._id}>
          <div>
            <h3>{job.position}</h3>
            <p>{job.company}</p>
            {job.location && <p>{job.location}</p>}
            {job.appliedDate && (
              <p>{new Date(job.appliedDate).toLocaleDateString()}</p>
            )}
            {job.notes && <p>{job.notes}</p>}
          </div>
          <div className="job-actions">
            <select
              value={job.status}
              onChange={(e) => onStatusChange(job._id, e.target.value)}
            >
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
            </select>
            <button onClick={() => onDelete(job._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default JobList;
