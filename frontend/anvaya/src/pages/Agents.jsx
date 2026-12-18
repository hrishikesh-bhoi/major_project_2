import { useState, useEffect } from 'react'

function Agents() {
  const [agentsList, setAgentsList] = useState([])
  const [loading, setLoading] = useState(true)
  const [agentName, setAgentName] = useState("")
  const [agentEmail, setAgentEmail] = useState("")
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const response = await fetch(
          "https://major-project-2-eta.vercel.app/api/agents"
        )

        const result = await response.json()

        if (response.ok) {
          setAgentsList(result.data.agents)
        }
      } catch (error) {
        console.error("Error fetching agents:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchAgents()
  }, [])

  const handleCreateAgent = async () => {
  if (!agentName.trim() || !agentEmail.trim()) {
    alert("Please enter agent name and email.")
    return
  }

  try {
    const response = await fetch(
      "https://major-project-2-eta.vercel.app/api/agents",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: agentName,
          email: agentEmail,
        }),
      }
    )

    const result = await response.json()

    if (response.ok) {
      setAgentsList([...agentsList, result.data.agent])
      setAgentName("")
      setAgentEmail("")
      setShowForm(false)

      alert("Agent created successfully!")
    } else {
      alert(result.message || "Failed to create agent.")
    }
  } catch (error) {
    console.error("Error creating agent:", error)
    alert("Something went wrong.")
  }
}

  return (
    <div className="container mt-4">
      <h2>Sales Agents</h2>
      <p>Manage your sales agents here.</p>
      <button className='btn btn-primary mt-2'
      onClick={() => setShowForm(!showForm)}
      >Add New Agent</button>

      {showForm && (
  <div className="card mt-4 p-4">
    <h4 className="mb-3">Add New Sales Agent</h4>

    <div className="mb-3">
      <label className="form-label">Agent Name</label>
      <input
        type="text"
        className="form-control"
        placeholder="Enter agent name"
        value={agentName}
        onChange={(e) => setAgentName(e.target.value)}
      />
    </div>

    <div className="mb-3">
      <label className="form-label">Email Address</label>
      <input
        type="email"
        className="form-control"
        placeholder="Enter email address"
        value={agentEmail}
        onChange={(e) => setAgentEmail(e.target.value)}
      />
    </div>
    <button className="btn btn-success"
    onClick={handleCreateAgent}
    >
      Create Agent
    </button>
  </div>
)}
      {loading ? (
  <p>Loading agents...</p>
) : (
  <div className="row mt-4">
    {agentsList.map((agent) => (
      <div className="col-md-6 col-lg-4 mb-3" key={agent._id}>
        <div className="card h-100">
          <div className="card-body">
            <h5 className="card-title">{agent.name}</h5>
            <p className="card-text">{agent.email}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
)}
    </div>
  )
}

export default Agents