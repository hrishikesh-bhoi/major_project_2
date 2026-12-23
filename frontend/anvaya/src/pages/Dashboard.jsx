import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

   const fetchLeads = async () => {
  try {
    const response = await fetch(
      'https://major-project-2-eta.vercel.app/api/leads'
    )

    const result = await response.json()

    setLeads(result.data.leads)

    } catch (error) {
  console.error('Error fetching leads:', error)
  setError('Failed to fetch leads. Please try again.')
} finally {
    setLoading(false);
  }
}

fetchLeads()

}, [])

  return (
    <div className="container mt-3">
      <h2 className="mb-4">Dashboard</h2>
      <p>Welcome to Anvaya CRM!</p>
      <div className="row mt-4">
        <div className="col-md-3 mb-3">
          <div className="card p-3 shadow-sm border-primary">
            <h5 className="mb-3">Total Leads</h5>
            <h3 className="fw-bold text-primary">{leads.length}</h3>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card p-3 shadow-sm border-primary">
            <h5 className="mb-3">New Leads</h5>
            <h3 className="fw-bold text-primary">{leads.filter((lead) => lead.status === 'New').length}</h3>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card p-3 shadow-sm border-primary">
            <h5 className="mb-3">Converted Leads</h5>
            <h3 className="fw-bold text-primary">{leads.filter((lead) => lead.status === 'Converted').length}</h3>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card p-3 shadow-sm border-primary">
            <h5 className="mb-3">Sales Agents</h5>
            <h3 className="fw-bold text-primary">{new Set(leads.map((lead) => lead.salesAgent)).size}</h3>
          </div>
        </div>
      </div>
      <div className="mt-5">

        <h3>Recent Leads</h3>
{loading ? (
  <p>Loading leads...</p>
) : error ? (
  <p className="text-danger">{error}</p>
) : (
  <div className="table-responsive mt-3">
          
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
             
                {leads.map((lead) => (
                  <tr key={lead._id}>
                          <td>
                            <Link to={`/leads/${lead._id}`}>
                            {lead.name}
                            </Link>
                            </td>
                          <td>{lead.source}</td>
                          <td>{lead.status}</td>
                          <td>{lead.priority}</td>
                          <td>{lead.salesAgent}</td>
                    </tr>
))}

             
            </tbody>
   
          </table>
          </div>
            
)}

      </div>

    </div>
  );
}

export default Dashboard;