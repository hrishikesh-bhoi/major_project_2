import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function LeadStatus() {

    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true)
    const [priorityFilter, setPriorityFilter] = useState("All");

    useEffect(() => {
  const fetchLeads = async () => {
    try {
      const response = await fetch(
        "https://major-project-2-eta.vercel.app/api/leads"
      )

      const result = await response.json()

      if (response.ok) {
        setLeads(result.data.leads)
      }
    } catch (error) {
      console.error("Error fetching leads:", error)
    } finally {
      setLoading(false)
    }
  }

  fetchLeads()
}, [])

const statuses = ["New", "Contacted", "Qualified", "Proposal Sent", "Closed"];



const groupedLeads = statuses.map(status => ({
  status,
  leads: leads.filter(lead =>
    lead.status === status &&
    (priorityFilter === "All" || lead.priority === priorityFilter)
  )
}))

    return (
        <>

        {loading && <p>Loading leads...</p>}
        <div className="container mt-4">
            <h2>Lead Status View</h2>
            <p>View and manage leads by their current status.</p>

            <div className="mb-3">
  <label className="form-label">Filter by Priority:</label>

  <select
    className="form-select"
    value={priorityFilter}
    onChange={(e) => setPriorityFilter(e.target.value)}
  >
    <option value="All">All Priorities</option>
    <option value="High">High</option>
    <option value="Medium">Medium</option>
    <option value="Low">Low</option>
  </select>
</div>

            {!loading && (
  <div className="row mt-4">
    {groupedLeads.map(group => (
      <div className="col-md-4 mb-4" key={group.status}>
        <div className="card h-100">
          <div className="card-header">
            <h5>
                {group.status}
                <span className="badge bg-secondary ms-2">
                    {group.leads.length}
                </span>
            </h5>
          </div>

          <div className="card-body">
            {group.leads.length === 0 && (
                <p className="text-muted">No leads in this status.</p>
                )}
            {group.leads.map(lead => (
              <div className="border rounded p-2 mb-2" key={lead._id}>
                <h6>
                    <Link to={`/leads/${lead._id}`}>
                    {lead.name}
                    </Link>
                    </h6>
                <p className="mb-0">Priority: {lead.priority}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
)}
        </div>
        </>
    )
}

export default LeadStatus;