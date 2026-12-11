const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const { initializeDatabase } = require("./db/db.connect");
const agentRoutes = require("./routes/agent.routes");
const leadRoutes = require("./routes/lead.routes");
const commentRoutes = require("./routes/comment.routes");
const tagRoutes = require("./routes/tag.routes");
const reportRoutes = require("./routes/report.routes");

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Welcome to Anvaya CRM API");
});

app.use("/api/agents", agentRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/leads", commentRoutes);
app.use("/api/tags", tagRoutes);
app.use("/api/reports", reportRoutes);
//server
const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
    console.log(`Server is running on port: http://localhost:${PORT}`);
    await initializeDatabase();
});