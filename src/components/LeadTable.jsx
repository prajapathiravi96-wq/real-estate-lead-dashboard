import { scoreLead } from "../utils/scoreLead";

function LeadTable({ leads, filter, setFilter }) {
  const filteredLeads =
    filter === "All"
      ? leads
      : leads.filter((lead) => scoreLead(lead).status === filter);

  return (
    <div className="table-section">
      <div className="table-header">
        <h2>Lead List</h2>

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Hot</option>
          <option>Warm</option>
          <option>Cold</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Budget</th>
            <th>Urgency</th>
            <th>Questions</th>
            <th>Site Visit</th>
            <th>Score</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredLeads.map((lead) => {
            const result = scoreLead(lead);

            return (
              <tr key={lead.id}>
                <td>{lead.name}</td>
                <td>{lead.phone}</td>
                <td>₹{lead.budget.toLocaleString()}</td>
                <td>{lead.urgency}</td>
                <td>{lead.questions}</td>
                <td>{lead.siteVisit ? "Yes" : "No"}</td>
                <td>{result.score}</td>
                <td>
                  <span className={`badge ${result.status.toLowerCase()}`}>
                    {result.status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default LeadTable;