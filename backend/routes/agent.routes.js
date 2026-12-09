const express = require("express");

const router = express.Router();

const {
    createAgent,
    createMultipleAgents,
    readAllAgents,
} = require("../controllers/agent.controller");

// POST API to create a single sales agent
router.post("/", async (req, res) => {
    try {
        const agent = await createAgent(req.body);

        res.status(201).json({
            message: "Agent added successfully.",
            data: {
                agent: agent
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding agent.",
            error: error.message
        });
    }
});

// POST API to create multiple sales agents
router.post("/bulk", async (req, res) => {
    try {
        const agents = await createMultipleAgents(req.body);

        res.status(201).json({
            message: "Agents added successfully.",
            data: {
                agents: agents
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding agents.",
            error: error.message
        });
    }
});

// GET API to fetch all sales agents
router.get("/", async (req, res) => {
    try {
        const agents = await readAllAgents();

        if (agents.length !== 0) {
            res.status(200).json({
                message: "Agents fetched successfully.",
                data: {
                    agents: agents
                }
            });
        } else {
            res.status(404).json({
                message: "No agents found."
            });
        }

    } catch (error) {
        res.status(500).json({
            message: "Error fetching agents.",
            error: error.message
        });
    }
});

module.exports = router;