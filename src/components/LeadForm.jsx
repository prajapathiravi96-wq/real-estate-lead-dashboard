import { useState } from "react";

function LeadForm({ onAddLead }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    budget: "",
    urgency: "Low",
    questions: "",
    siteVisit: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newLead = {
      id: Date.now(),
      name: form.name,
      phone: form.phone,
      budget: Number(form.budget),
      urgency: form.urgency,
      questions: Number(form.questions),
      siteVisit: form.siteVisit,
    };

    onAddLead(newLead);

    setForm({
      name: "",
      phone: "",
      budget: "",
      urgency: "Low",
      questions: "",
      siteVisit: false,
    });
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <h2>Add New Lead</h2>

      <input
        name="name"
        placeholder="Customer Name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        name="phone"
        placeholder="Phone Number"
        value={form.phone}
        onChange={handleChange}
        required
      />

      <input
        name="budget"
        type="number"
        placeholder="Budget"
        value={form.budget}
        onChange={handleChange}
        required
      />

      <select name="urgency" value={form.urgency} onChange={handleChange}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <input
        name="questions"
        type="number"
        placeholder="Questions Asked"
        value={form.questions}
        onChange={handleChange}
        required
      />

      <label className="checkbox">
        <input
          type="checkbox"
          name="siteVisit"
          checked={form.siteVisit}
          onChange={handleChange}
        />
        Interested in Site Visit
      </label>

      <button type="submit">Add Lead</button>
    </form>
  );
}

export default LeadForm;