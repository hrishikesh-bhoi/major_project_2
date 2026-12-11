const Lead = require("../models/Lead");

// Get leads closed during the last 7 days
async function getLastWeekReport() {
    try {

        const savenDaysAgo = new Date();
        savenDaysAgo.setDate(savenDaysAgo.getDate() - 7);

        const leads = await Lead.find({
            status: "Closed",
            closedAt: { $gte: savenDaysAgo }
        });

        return leads;

    } catch (error) {
        throw error;
    }
}

// Get total number of Leads currently in the pipeline
async function getPipelineReport() {
    try {

        const totalLeadsInPipeline = await Lead.countDocuments({ status: { $ne: "Closed" } });

        return {
            totalLeadsInPipeline: totalLeadsInPipeline
        };

    } catch (error) {
        throw error;
    }
} 

module.exports = {
    getLastWeekReport,
    getPipelineReport
};