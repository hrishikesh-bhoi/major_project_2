import { useState, useEffect } from "react";
import { Link } from "react-router-dom"

function SalesAgentView() {

    const [agents, setAgents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [leads, setLeads] = useState([])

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

      {!loading && (
  <div className="row mt-4">

    {agents.map(agent => {
        const assignedLeads = leads.filter(
            lead => lead.salesAgent === agent._id
            );
            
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