import { useState, useEffect } from "react";
import { Link } from "react-router-dom"

function SalesAgentView() {

    const [agents, setAgents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [leads, setLeads] = useState([])
    const [statusFilter, setStatusFilter] = useState("All")
    const [priorityFilter, setPriorityFilter] = useState("All")
    const [sortOrder, setSortOrder] = useState("None");

    useEffect(() => {
        const fetchAgents = async () => {
            try {
                const response = await fetch(
                    "https://major-project-2-eta.vercel.app/api/agents"
                    );

        const result = await response.json();

        if (response.ok) {
            setAgents(result.data.agents);

            const leadsResponse = await fetch(
                "https://major-project-2-eta.vercel.app/api/leads"
                );

       const leadsResult = await leadsResponse.json();

       if (leadsResponse.ok) {
        setLeads(leadsResult.data.leads);
       }
            }
            } catch (error) {
      console.error("Error fetching agents:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchAgents();
}, []);

  return (
    <>
    {
        loading && <p>Loading sales agents...</p>
    }
    <div className="container mt-4">
      <h2>Sales Agent View</h2>
      <p>View sales agents and their assigned leads.</p>
      <div className="mb-3">
        <label className="form-label mb-2">Filter by Status:</label>

        <select className="form-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
          <option value="Proposal Sent">Proposal Sent</option>
          <option value="Closed">Closed</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label mb-2">Filter by Priority:</label>
        <select
        className="form-select" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label mb-2">Sort by Time to Close:</label>

        <select 
        className="form-select" value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="None">Default Order</option>
          <option value="Ascending">Shortest First</option>
          <option value="Descending">Longest First</option>
        </select>
      </div>

      {!loading && (
  <div className="row mt-4">

    {agents.map(agent => {
        const assignedLeads = leads.filter(
            lead => lead.salesAgent === agent._id && 
            (statusFilter === "All" || lead.status === statusFilter) &&
            (priorityFilter === "All" || lead.priority === priorityFilter)
            )
            .sort((a,b) => {
              if(sortOrder === "Ascending") {
                return a.timeToClose - b.timeToClose;
              }

              if (sortOrder === "Descending") {
                return b.timeToClose - a.timeToClose
              }
              return 0;
            });
            
  return (
    <div className="col-md-4 mb-4" key={agent._id}>
        <div className="card h-100">
          <div className="card-body">
            <h5 className="card-title">{agent.name}</h5>
            <p className="card-text">{agent.email}</p>
            <p className="card-text">
                Assigned Leads: {assignedLeads.length}
            </p>
            {assignedLeads.length === 0 && (
              <p className="text-muted mt-2">
                No leads assigned yet.
              </p>
              )}
            <ul className="list-group mt-3">
              {assignedLeads.map(lead => (
                <li className="list-group-item" key={lead._id}>
                  <Link to={`/leads/${lead._id}`}>
                  {lead.name}
                  <br />
                  <small className="text-muted">
                    Status: {lead.status} | Time to Close: {lead.timeToClose} days
                  </small>
                  </Link>
                </li>
                 ))}
            </ul>
          </div>
        </div>
      </div>
    );
})}
  </div>
)}
    </div>
    </>
  )
}

export default SalesAgentView