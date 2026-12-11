const express = require('express');
const router = express.Router();

const {
    getLastWeekReport, getPipelineReport } = require('../controllers/report.controller');

// GET API to fetch leads closed during the last 7 days
router.get('/last-week', async (req, res) => {
    try {

        const leads = await getLastWeekReport();
        res.status(200).json({ message: "Last week report fetched successfully", data: { leads: leads } });

    } catch (error) {
        res.status(500).json({ message: "Error fetching last week report", error: error.message });
    }
});


// GET API to fetch total number of Leads currently in the pipeline
router.get('/pipeline', async (req, res) => {
    try {

        const report = await getPipelineReport();
        res.status(200).json({ message: "Pipeline report fetched successfully", data: { report: report } });

    } catch (error) {
        res.status(500).json({ message: "Error fetching pipeline report", error: error.message });
    }
});

module.exports = router;