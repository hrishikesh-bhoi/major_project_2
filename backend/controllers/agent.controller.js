const SalesAgent = require("../models/SalesAgent");

// Create a new sales agent in the database
async function createAgent(agentData) {
    try {
        const newAgent = new SalesAgent(agentData);

        const savedAgent = await newAgent.save();

        return savedAgent;

    } catch (error) {
        throw error;
    }
}

// Create multiple sales agents in the database
async function createMultipleAgents(agents) {
    try {
        const savedAgents = await SalesAgent.insertMany(agents);

        return savedAgents;

    } catch (error) {
        throw error;
    }
}

// Get all sales agents from the database
async function readAllAgents() {
    try {
        const allAgents = await SalesAgent.find();

        return allAgents;

    } catch (error) {
        throw error;
    }
}



module.exports = {
    createAgent,
    createMultipleAgents,
    readAllAgents,
};
