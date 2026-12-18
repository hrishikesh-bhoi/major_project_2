const express = require("express");

const router = express.Router();

const {
    createLead,
    createMultipleLeads,
    getAllLeads,
    getLeadById,
    updateLead,
    deleteLead         
} = require("../controllers/lead.controller");

// POST API to create a single lead
router.post("/", async (req, res) => {
    try {
        const lead = await createLead(req.body);

        res.status(201).json({
            message: "Lead added successfully.",
            data: {
                lead: lead
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding lead.",
            error: error.message
        });
    }       
} );

// POST API to create multiple leads
router.post("/bulk", async (req, res) => {
    try {
        const leads = await createMultipleLeads(req.body);  

        res.status(201).json({
            message: "Leads added successfully.",
            data: {
                leads: leads
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding leads.",
            error: error.message
        });
    }
});

// GET API to fetch all leads
router.get("/", async (req, res) => {
    try {
        const filters = req.query;
        const leads = await getAllLeads(filters);  
        
        if (leads.length !== 0) {
            res.status(200).json({
                message: "Leads fetched successfully.",
                data: {
                    leads: leads
                }
            });
        } else {
            res.status(404).json({
                message: "No leads found."
            });
        }
    } catch (error) {
        res.status(500).json({
            message: "Error fetching leads.",   
            error: error.message
        });
    }
});

// GET API to fetch a lead by ID
router.get("/:id", async (req, res) => {
    try {
        const lead = await getLeadById(req.params.id);
        if (lead) {
            res.status(200).json({
                message: "Lead fetched successfully.",      
                data: {
                    lead: lead
                }
            });
        } else {
            res.status(404).json({
                message: "Lead not found."
            });
        }   
    } catch (error) {
        res.status(500).json({
            message: "Error fetching lead.",
            error: error.message
        });
    }
});

// PUT API to update an existing lead
router.put("/:id", async (req, res) => {
    try {
        const updatedLead = await updateLead(req.params.id, req.body);

       if (updatedLead) {
            res.status(200).json({
                message: "Lead updated successfully.",
                data: {
                    lead: updatedLead
                }
            });
        } else {
            res.status(404).json({
                message: "Lead not found."
            });
        }   
    } catch (error) {
        res.status(500).json({
            message: "Error updating lead.",
            error: error.message
        });
    }
});

// DELETE API to remove a lead
router.delete("/:id", async (req, res) => {
    try {
        const deletedLead = await deleteLead(req.params.id);

        if (deletedLead) {
            res.status(200).json({
                message: "Lead deleted successfully.",
                data: {
                    lead: deletedLead
                }
            });
        } else {
            res.status(404).json({
                message: "Lead not found."
            });
        }
    } catch (error) {
        res.status(500).json({
            message: "Error deleting lead.",
            error: error.message
        });
    }
});

module.exports = router;