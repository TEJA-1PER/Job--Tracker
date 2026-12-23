import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getJobs = async () => {
  const res = await api.get("/jobs");
  return res.data;
};

export const createJob = async (jobData) => {
  const res = await api.post("/jobs", jobData);
  return res.data;
};

export const updateJobStatus = async (id, status) => {
  const res = await api.put(`/jobs/${id}`, { status });
  return res.data;
};

export const deleteJob = async (id) => {
  const res = await api.delete(`/jobs/${id}`);
  return res.data;
};