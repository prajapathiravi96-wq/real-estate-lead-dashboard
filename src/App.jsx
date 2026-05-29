import { useState } from "react";
import Navbar from "./components/Navbar";
import StatsCard from "./components/StatsCard";
import LeadTable from "./components/LeadTable";
import LeadForm from "./components/LeadForm";
import { initialLeads } from "./data/leads";
import { scoreLead } from "./utils/scoreLead";
import "./App.css";

function App() {
  const [leads, setLeads] = useState(initialLeads);
  const [filter, setFilter] = useState("All");

  const hotLeads = leads.filter((lead) => scoreLead(lead).status === "Hot");
  const warmLeads = leads.filter((lead) => scoreLead(lead).status === "Warm");
  const coldLeads = leads.filter((lead) => scoreLead(lead).status === "Cold");

  const addLead = (newLead) => {
    setLeads([newLead, ...leads]);
  };

  return (
    <>
      <Navbar />

      <main className="container">
        <section className="stats-grid">
          <StatsCard title="Total Leads" value={leads.length} />
          <StatsCard title="Hot Leads" value={hotLeads.length} />
          <StatsCard title="Warm Leads" value={warmLeads.length} />
          <StatsCard title="Cold Leads" value={coldLeads.length} />
        </section>

        <LeadForm onAddLead={addLead} />

        <LeadTable leads={leads} filter={filter} setFilter={setFilter} />
      </main>
    </>
  );
}

export default App;