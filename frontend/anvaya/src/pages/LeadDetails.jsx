import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

function LeadDetails() {

    const { id } = useParams();
    const [lead, setLead] = useState(null);
    const [loading, setLoading] = useState(true);
    const [agentsList, setAgentsList] = useState([])
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState("")
    const [editSource, setEditSource] = useState("")
    const [editSalesAgent, setEditSalesAgent] = useState("")
    const [editStatus, setEditStatus] = useState("")
    const [editPriority, setEditPriority] = useState("")
    const [editTimeToClose, setEditTimeToClose] = useState("")
    const [editTags, setEditTags] = useState("");
    const [comments, setComments] = useState([])
    const [commentText, setCommentText] = useState("")
    const [commentAuthor, setCommentAuthor] = useState("")


useEffect(() => {
  const fetchLead = async () => {
    try {
      const response = await fetch(
        `https://major-project-2-eta.vercel.app/api/leads/${id}`
      )

      const result = await response.json()

      if (response.ok) {
        setLead(result.data.lead)
      } else {
        alert(result.message || "Failed to fetch lead.")
      }
    } catch (error) {
      console.error("Error fetching lead:", error)
    } finally {
      setLoading(false)
    }
  }

  fetchLead()
}, [id])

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
    }
  }

  fetchAgents()
}, [])

useEffect(() => {
  const fetchComments = async () => {
    try {
      const response = await fetch(
        `https://major-project-2-eta.vercel.app/api/leads/${id}/comments`
      )

      const result = await response.json()

      if (response.ok) {
        setComments(result.data.comments)
      }
    } catch (error) {
      console.error("Error fetching comments:", error)
    }
  }

  fetchComments()
}, [id])

const handleEditClick = () => {
  setEditName(lead.name)
  setEditSource(lead.source)
  setEditSalesAgent(lead.salesAgent)
  setEditStatus(lead.status)
  setEditPriority(lead.priority)
  setEditTimeToClose(lead.timeToClose)
  setEditTags(lead.tags.join(", "))

  setIsEditing(true)
}

const handleUpdateLead = async () => {
  if (
    !editName.trim() ||
    !editSource ||
    !editSalesAgent ||
    !editTimeToClose ||
    Number(editTimeToClose) < 1 ||
    !Number.isInteger(Number(editTimeToClose))
  ) {
    alert("Please fill all required fields correctly.")
    return
  }

  const updatedLead = {
    name: editName.trim(),
    source: editSource,
    salesAgent: editSalesAgent,
    status: editStatus,
    priority: editPriority,
    timeToClose: Number(editTimeToClose),
    tags: editTags
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag !== ""),
  }

  try {
  const response = await fetch(
    `https://major-project-2-eta.vercel.app/api/leads/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedLead),
    }
  )

  const result = await response.json()

  if (!response.ok) {
    alert(result.message || "Failed to update lead.")
    return
  }

  setLead(result.data.lead)
  setIsEditing(false)

  alert("Lead updated successfully!")
} catch (error) {
  console.error("Error updating lead:", error)
  alert("Something went wrong. Please try again.")
}
}

const handleAddComment = async () => {
  if (!commentText.trim()) {
    alert("Please enter a comment.")
    return
  }

  if (!commentAuthor) {
    alert("Please select a Sales Agent.")
    return
  }

  const newComment = {
    author: commentAuthor,
    commentText: commentText.trim(),
  }

  try {
    const response = await fetch(
      `https://major-project-2-eta.vercel.app/api/leads/${id}/comments`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newComment),
      }
    )

    const result = await response.json()

    if (!response.ok) {
      alert(result.message || "Failed to add comment.")
      return
    }

    setComments([...comments, result.data.comment])
    setCommentText("")
    setCommentAuthor("")

    alert("Comment added successfully!")
  } catch (error) {
    console.error("Error adding comment:", error)
    alert("Something went wrong. Please try again.")
  }
}

if (loading) {
  return <div className="container mt-4">Loading lead details...</div>
}

if (!lead) {
  return (
    <div className="container mt-4">
      <h3>Lead not found.</h3>
    </div>
  )
}


return (
  <div className="container mt-4">

    
    <h2 className="mb-4">Lead Details</h2>

    {isEditing ? (
  <div className="card p-4">
    <h4>Edit Lead</h4>

    <div className="mb-3">
  <label className="form-label">Lead Name</label>
  <input
    type="text"
    className="form-control"
    value={editName}
    onChange={(e) => setEditName(e.target.value)}
  />
</div>
<div className="mb-3">
  <label className="form-label">Lead Source</label>
  <select
    className="form-select"
    value={editSource}
    onChange={(e) => setEditSource(e.target.value)}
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
  <select
    className="form-select"
    value={editSalesAgent}
    onChange={(e) => setEditSalesAgent(e.target.value)}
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
  <select
    className="form-select"
    value={editStatus}
    onChange={(e) => setEditStatus(e.target.value)}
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
  <select
    className="form-select"
    value={editPriority}
    onChange={(e) => setEditPriority(e.target.value)}
  >
    <option value="High">High</option>
    <option value="Medium">Medium</option>
    <option value="Low">Low</option>
  </select>
</div>
<div className="mb-3">
  <label className="form-label">Time to Close (Days)</label>
  <input
    type="number"
    className="form-control"
    min="1"
    step="1"
    value={editTimeToClose}
    onChange={(e) => setEditTimeToClose(e.target.value)}
  />
</div>
<div className="mb-3">
  <label className="form-label">Tags (comma separated)</label>
  <input
    type="text"
    className="form-control"
    value={editTags}
    onChange={(e) => setEditTags(e.target.value)}
    placeholder="Education, Interested"
  />
</div>
<div className="d-flex gap-2 mt-4">
  <button
    type="button"
    className="btn btn-outline-secondary px-4"
    onClick={() => setIsEditing(false)}
  >
    Cancel
  </button>

  <button
    type="button"
    className="btn btn-success px-4"
    onClick={handleUpdateLead}
  >
    Update Lead
  </button>
</div>
  </div>
) : (
<div className="card p-4">

  <div className="d-flex justify-content-between align-items-center">
    <h4 className="mb-0">{lead.name}</h4>

    <button
      type="button"
      className="btn btn-primary btn-sm px-3"
      onClick={handleEditClick}
    >
      Edit Lead
    </button>
  </div>

  <hr />

  <div className="text-start mt-2">
    <p><strong>Source:</strong> {lead.source}</p>
    <p><strong>Status:</strong> {lead.status}</p>
    <p><strong>Priority:</strong> {lead.priority}</p>
    <p><strong>Time to Close:</strong> {lead.timeToClose} days</p>

    <p>
      <strong>Sales Agent:</strong>{" "}
      {agentsList.find(agent => agent._id === lead.salesAgent)?.name || "Unknown"}
    </p>

    <p className="mb-0">
      <strong>Tags:</strong> {lead.tags.join(", ")}
    </p>
  </div>

</div>
)}
<hr className="my-4" />

<h3>Comments</h3>
<div className="mt-3">
  {comments.length === 0 ? (
    <p>No comments yet.</p>
  ) : (
    comments.map((comment) => (
      <div key={comment._id} className="card mb-2">
        <div className="card-body">
          <p>{comment.commentText}</p>
          <small className="text-muted d-block">
            By: {agentsList.find((agent) => agent._id === comment.author)?.name || "Unknown"}
          </small>
          <small className="text-muted">
            {new Date(comment.createdAt).toLocaleString()}
          </small>
        </div>
      </div>
    ))
  )}
</div>
<div className="mb-3">
  <label className="form-label">Comment Author</label>
  <select
    className="form-select"
    value={commentAuthor}
    onChange={(e) => setCommentAuthor(e.target.value)}
  >
    <option value="">Select Sales Agent</option>

    {agentsList.map((agent) => (
      <option key={agent._id} value={agent._id}>
        {agent.name}
      </option>
    ))}
  </select>
</div>
<div className="mt-3">
  <textarea
    className="form-control"
    rows="3"
    placeholder="Write your comment..."
    value={commentText}
    onChange={(e) => setCommentText(e.target.value)}
  />
  <button className="btn btn-primary mt-2 mb-2"
  onClick={handleAddComment}
  >
  Add Comment
</button>
</div>
  </div>
)

}

export default LeadDetails
