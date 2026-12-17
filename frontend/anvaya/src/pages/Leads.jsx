import { useEffect, useState } from "react";

function Leads() {
  const [leads, setLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [agentFilter, setAgentFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const response = await fetch(
          "https://major-project-2-eta.vercel.app/api/leads"
        );

        const result = await response.json();

        setLeads(result.data.leads);
      } catch (error) {
        console.error("Error fetching leads:", error);
        setError("Failed to fetch leads. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

const agents = [...new Set(leads.map((lead) => lead.salesAgent))];

const filteredLeads = leads.filter((lead) => {
  const matchesSearch = lead.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

const matchesStatus =
  statusFilter === "All" || lead.status === statusFilter;

const matchesAgent =
  agentFilter === "All" || lead.salesAgent === agentFilter;

return matchesSearch && matchesStatus && matchesAgent;
});


  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h2 className="mb-3">Leads Management</h2>
        <button className="btn btn-primary">
          + Create Lead
          </button>
          </div>
      <p>Manage all your leads here.</p>
      <input
      type="text"
      className="form-control mt-3"
      placeholder="Search leads by name..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
      className="form-select mt-3"
      value={statusFilter}
      onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="All">All Statuses</option>
        <option value="New">New</option>
        <option value="Contacted">Contacted</option>
        <option value="Qualified">Qualified</option>
        <option value="Converted">Converted</option>
        </select>

        <select
        className="form-select mt-3"
        value={agentFilter}
        onChange={(e) => setAgentFilter(e.target.value)}
        >
          <option value="All">All Sales Agents</option>
          {agents.map((agent) => (
            <option key={agent} value={agent}>
              {agent}
              </option>
              ))}
              </select>

      {loading ? (
        <p>Loading leads...</p>
      ) : error ? (
        <p className="text-danger">{error}</p>
      ) : (
        <div className="table-responsive mt-4">
          <table className="table table-bordered table-hover">
            <thead>
              <tr>
                <th>Name</th>
                <th>Source</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Sales Agent</th>
              </tr>
            </thead>

            <tbody>
              {filteredLeads.length > 0 ? (
                filteredLeads.map((lead) => (
                  <tr key={lead._id}>
                    <td>{lead.name}</td>
                    <td>{lead.source}</td>
                    <td>{lead.status}</td>
                    <td>{lead.priority}</td>
                    <td>{lead.salesAgent}</td>
                    </tr>
                    ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center">
                          No leads found.
                          </td>
                          </tr>
                          )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Leads;
