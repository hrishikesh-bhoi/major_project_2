const Lead = require("../models/Lead");

// Create a new lead in the database
async function createLead(leadData) {
    try {

        const newLead = new Lead(leadData);

        const savedLead = await newLead.save();

        return savedLead;

    } catch (error) {

        throw error;
    }
}

// Create multiple leads in the database
async function createMultipleLeads(leadsData) {
    try {

        const savedLeads = await Lead.insertMany(leadsData);

        return savedLeads;

    } catch (error) {
        throw error;
    }
}

// Get all leads from the database
async function getAllLeads(filters) {
    try {

        const allLeads = await Lead.find(filters);

        return allLeads;

    } catch (error) {
        throw error;
    }
}

// Get a lead by ID from the database
async function getLeadById(leadId) {
    try {
        const lead = await Lead.findById(leadId);
        return lead;
    } catch (error) {
        throw error;
    }
}

// Update an existing lead in the database
async function updateLead(leadId, updatedData) {
    try {
        const lead = await Lead.findById(leadId);

        if (!lead) {
            return null;
        }

        Object.assign(lead, updatedData);

        const updatedLead = await lead.save();

        return updatedLead;

    } catch (error) {
        throw error;
    }
}

// Delete a lead by ID from the database
async function deleteLead(leadId) {
    try {
        const deletedLead = await Lead.findByIdAndDelete(leadId);

        return deletedLead;

    } catch (error) {
        throw error;
    }
}

module.exports = {
    createLead,
    createMultipleLeads,
    getAllLeads,
    getLeadById,
    updateLead,
    deleteLead
};