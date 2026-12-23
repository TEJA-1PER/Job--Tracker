import { useState } from "react";

function JobForm({ onAdd }) {
  const [form, setForm] = useState({
    company: "",
    position: "",
    status: "applied",
    location: "",
    appliedDate: "",
    notes: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.company || !form.position) return;
    const data = { ...form };
    if (!data.appliedDate) delete data.appliedDate;
    onAdd(data);
    setForm({
      company: "",
      position: "",
      status: "applied",
      location: "",
      appliedDate: "",
      notes: "",
    });
  };

  return (
    <form className="job-form" onSubmit={handleSubmit}>
      <input name="company" placeholder="Company" value={form.company} onChange={handleChange} required />
      <input name="position" placeholder="Position" value={form.position} onChange={handleChange} required />
      <input name="location" placeholder="Location" value={form.location} onChange={handleChange} />
      <select name="status" value={form.status} onChange={handleChange}>
        <option value="applied">Applied</option>
        <option value="interview">Interview</option>
        <option value="offer">Offer</option>
        <option value="rejected">Rejected</option>
      </select>
      <input type="date" name="appliedDate" value={form.appliedDate} onChange={handleChange} />
      <input name="notes" placeholder="Notes (optional)" value={form.notes} onChange={handleChange} />
      <button type="submit">Add Job</button>
    </form>
  );
}

export default JobForm;
