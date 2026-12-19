import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Leads() {
  const [leads, setLeads] = useState([]);
  const [agentsList, setAgentsList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [agentFilter, setAgentFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("None");
  const [timeSortOrder, setTimeSortOrder] = useState("None");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [source, setSource] = useState("");
  const [salesAgent, setSalesAgent] = useState("");
  const [status, setStatus] = useState("New");
  const [priority, setPriority] = useState("Medium");
  const [timeToClose, setTimeToClose] = useState("");
  const [tags, setTags] = useState("");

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

    const fetchAgents = async () => {
  try {
    const response = await fetch(
      "https://major-project-2-eta.vercel.app/api/agents"
    );

    const result = await response.json();

    setAgentsList(result.data.agents);
  } catch (error) {
    console.error("Error fetching agents:", error);
  }
};
    fetchLeads();
    fetchAgents();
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

const sortedLeads = [...filteredLeads].sort((a, b) => {
  const priority = {
    High: 3,
    Medium: 2,
    Low: 1,
  };

  if (sortOrder === "High") {
    return priority[b.priority] - priority[a.priority];
  }

  if (sortOrder === "Low") {
    return priority[a.priority] - priority[b.priority];
  }

  if (timeSortOrder === "Low") {
  return a.timeToClose - b.timeToClose;
}

if (timeSortOrder === "High") {
  return b.timeToClose - a.timeToClose;
}


return 0;
});

const handleCreateLead = async () => {
  if (
  !leadName.trim() ||
  !source ||
  !salesAgent ||
  !timeToClose ||
  Number(timeToClose) < 1 ||
  !Number.isInteger(Number(timeToClose))
) {
  alert("Please fill all required fields correctly.");
  return;
}

const tagsArray = tags
  .split(",")
  .map((tag) => tag.trim())
  .filter((tag) => tag !== "");

  const newLead = {
  name: leadName.trim(),
  source,
  salesAgent,
  status,
  priority,
  timeToClose: Number(timeToClose),
  tags: tagsArray,
};

try {
  const response = await fetch(
    "https://major-project-2-eta.vercel.app/api/leads",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newLead),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    alert(result.message || "Failed to create lead.");
    return;
  }

  setLeads((prevLeads) => [...prevLeads, result.data.lead]);

  setLeadName("");
  setSource("");
  setSalesAgent("");
  setStatus("New");
  setPriority("Medium");
  setTimeToClose("");
  setTags("");
  setShowForm(false);

  alert("Lead created successfully!");
} catch (error) {
  console.error("Error creating lead:", error);
  alert("Something went wrong. Please try again.");
}
};

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h2 className="mb-3">Leads Management</h2>

        <button
        className="btn btn-primary"
        onClick={() => setShowForm(true)}
        >
          + Create Lead
          </button>
          </div>
      <p>Manage all your leads here.</p>
      {showForm && (
        <div className="card p-4 mt-4">
          <h4>Create New Lead</h4>
          <div className="mb-3">
            <label className="form-label">Lead Name</label>
            <input
            type="text"
            className="form-control"
            placeholder="Enter lead name"
            value={leadName}
            onChange={(e) => setLeadName(e.target.value)} 
            />
          </div>
           
            <div className="mb-3">
              <label className="form-label">Lead Source</label>
              <select className="form-select"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              >
                <option value="">Select Source</option>
                <option value="Website">Website</option>
                <option value="Referral">Referral</option>
                <option value="Cold Call">Cold Call</option>
                <option value="Advertisement">Advertisement</option>
                <option value="Email">Email</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Sales Agent</label>
              <select className="form-select"
              value={salesAgent}
              onChange={(e) => setSalesAgent(e.target.value)}
              >
                <option value="">Select Sales Agent</option>
                {agentsList.map((agent) => (
                  <option key={agent._id} value={agent._id}>
                    {agent.name}
                    </option>
                    ))}
                    </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Lead Status</label>
              <select className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Qualified">Qualified</option>
                <option value="Proposal Sent">Proposal Sent</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Priority</label>
              <select className="form-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              >
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Time to Close (Days)</label>
              <input
              type="number"
              className="form-control"
              placeholder="Enter number of days"
              min="1"
              value={timeToClose}
              onChange={(e) => setTimeToClose(e.target.value)}  
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Tags</label>
              <input
              type="text"
              className="form-control"
              placeholder="Enter tags separated by commas"
              value={tags}
              onChange={(e) => setTags(e.target.value)} 
              />
              <small className="text-muted">
                Example: Education, Interested
              </small>
            </div>
            <div className="d-flex gap-2">
              <button type="button" className="btn btn-success" onClick={handleCreateLead}>
                Save Lead
              </button>
              <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              </div>
          </div>
        )}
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
        <option value="Proposal Sent">Proposal Sent</option>
        <option value="Closed">Closed</option>
        </select>

        <select
        className="form-select mt-3"
        value={agentFilter}
        onChange={(e) => setAgentFilter(e.target.value)}
        >
          <option value="All">All Sales Agents</option>
          {agentsList.map((agent) => (
            <option key={agent._id} value={agent._id}>
              {agent.name}
              </option>
              ))}
              </select>

              <select
              className="form-select mt-3"
              value={sortOrder}
              onChange={(e) => {
                setSortOrder(e.target.value);
                setTimeSortOrder("None");
                }}
              >
                <option value="None">Sort by Priority</option>
                <option value="High">High to Low</option>
                <option value="Low">Low to High</option>
                </select>

                <select
                className="form-select mt-3"
                value={timeSortOrder}
                onChange={(e) => {
                  setTimeSortOrder(e.target.value);
                  setSortOrder("None");
                  }}
                >
                  <option value="None">Sort by Time to Close</option>
                  <option value="Low">Shortest Time First</option>
                  <option value="High">Longest Time First</option>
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
              {sortedLeads.length > 0 ? (
                sortedLeads.map((lead) => (
                  <tr key={lead._id}>
                    <td>
                      <Link to={`/leads/${lead._id}`}>
                      {lead.name}
                      </Link>
                      </td>
                    <td>{lead.source}</td>
                    <td>{lead.status}</td>
                    <td>{lead.priority}</td>
                    <td>{agentsList.find((agent) => agent._id === lead.salesAgent)?.name || "Unknown"}</td>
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
