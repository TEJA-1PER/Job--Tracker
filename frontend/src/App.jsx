import { useEffect, useState } from "react";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import { getJobs, createJob, updateJobStatus, deleteJob } from "./services/api";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  const loadJobs = async () => {
    try {
      const data = await getJobs();
      setJobs(data);
      setError("");
    } catch {
      setError("Could not load jobs. Is the backend running?");
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleAdd = async (jobData) => {
    await createJob(jobData);
    loadJobs();
  };

  const handleStatusChange = async (id, status) => {
    await updateJobStatus(id, status);
    loadJobs();
  };

  const handleDelete = async (id) => {
    await deleteJob(id);
    loadJobs();
  };

  const filteredJobs =
    filter === "All" ? jobs : jobs.filter((job) => job.status === filter);

  return (
    <div className="container">
      <h1>Job Application Tracker</h1>
      <JobForm onAdd={handleAdd} />
      {error && <p className="error">{error}</p>}
      <div className="filters">
  {[
    { label: "All", value: "All" },
    { label: "Applied", value: "applied" },
    { label: "Interview", value: "interview" },
    { label: "Offer", value: "offer" },
    { label: "Rejected", value: "rejected" },
  ].map((s) => (
    <button
      key={s.value}
      className={filter === s.value ? "active" : ""}
      onClick={() => setFilter(s.value)}
    >
      {s.label}
    </button>
  ))}
</div>
           
      <JobList
        jobs={filteredJobs}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;