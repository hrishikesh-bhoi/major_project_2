import { useState, useEffect } from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

function Reports() {
  const [closedLeads, setClosedLeads] = useState([])
  const [pipeline, setPipeline] = useState(0)
  const [loading, setLoading] = useState(true)
  const [agentsList, setAgentsList] = useState([])
  const [leads, setLeads] = useState([])

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const closedResponse = await fetch(
          "https://major-project-2-eta.vercel.app/api/reports/last-week"
        )

        const pipelineResponse = await fetch(
          "https://major-project-2-eta.vercel.app/api/reports/pipeline"
        )

        const closedResult = await closedResponse.json()
        const pipelineResult = await pipelineResponse.json()

        const agentsResponse = await fetch(
          "https://major-project-2-eta.vercel.app/api/agents"
          )

        const agentsResult = await agentsResponse.json()

        if (agentsResponse.ok) {
          setAgentsList(agentsResult.data.agents)
          }

        if (closedResponse.ok && pipelineResponse.ok) {
          setClosedLeads(closedResult.data.leads)
          setPipeline(
            pipelineResult.data.report.totalLeadsInPipeline
          )
        }

        const leadsResponse = await fetch(
          "https://major-project-2-eta.vercel.app/api/leads"
          )
          
        const leadsResult = await leadsResponse.json()

        if (leadsResponse.ok) {
          setLeads(leadsResult.data.leads)
          }
      } catch (error) {
        console.error("Error fetching reports:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  const pieData = [
  {
    name: "Closed Leads (Last 7 Days)",
    value: closedLeads.length,
  },
  {
    name: "Current Pipeline",
    value: pipeline,
  },
]

const COLORS = ["#198754", "#0d6efd"]

const agentData = Object.values(
  closedLeads.reduce((acc, lead) => {
    const agent = agentsList.find(
      (agent) => agent._id === lead.salesAgent
    )

    const agentName = agent ? agent.name : "Unknown"

    if (!acc[agentName]) {
      acc[agentName] = {
        name: agentName,
        closedLeads: 0,
      }
    }

    acc[agentName].closedLeads += 1

    return acc
  }, {})
)

const statusData = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal Sent",
  "Closed",
].map((status) => ({
  status: status,
  total: leads.filter((lead) => lead.status === status).length,
}))

  return (
    <div className="container mt-4">
      <h2>Reports</h2>
      <p>View your sales reports and performance here.</p>

      {loading ? (
        <p>Loading reports...</p>
      ) : ( <>
<div className="card p-4 mt-4">
  <h4 className="text-center mb-3">
    Closed Leads vs Current Pipeline
  </h4>

  <ResponsiveContainer width="100%" height={300}>
    <PieChart>
      <Pie
        data={pieData}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={100}
        label
      >
        {pieData.map((entry, index) => (
          <Cell
            key={`cell-${index}`}
            fill={COLORS[index]}
          />
        ))}
      </Pie>

      <Tooltip />
      <Legend />
    </PieChart>
  </ResponsiveContainer>
</div>
<div className="card p-4 mt-4">
  <h4 className="text-center mb-3">
    Closed Leads by Sales Agent (Last 7 Days)
  </h4>

  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={agentData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis allowDecimals={false} />
      <Tooltip />
      <Legend />

      <Bar
        dataKey="closedLeads"
        fill="#198754"
        name="Closed Leads"
      />
    </BarChart>
  </ResponsiveContainer>
</div>
<div className="card p-4 mt-4 mb-4">
  <h4 className="text-center mb-3">
    Lead Status Distribution
  </h4>

  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={statusData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="status" />
      <YAxis allowDecimals={false} />
      <Tooltip />
      <Legend />

      <Bar
        dataKey="total"
        fill="#0d6efd"
        name="Total Leads"
      />
    </BarChart>
  </ResponsiveContainer>
</div>
</>

      )}
      
    </div>
  )
}

export default Reports
