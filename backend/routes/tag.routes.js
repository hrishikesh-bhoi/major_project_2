const express = require("express");

const router = express.Router();

const { createTag, getAllTags } = require("../controllers/tag.controller");

// POST API to create a new tag
router.post("/", async (req, res) => {
    try {

        const tagData =  await createTag(req.body);

        res.status(201).json({ message: "Tag created successfully", 
            data: {
            tag: tagData
        } });

    } catch (error) {
        res.status(500).json({ message: "Error creating tag", error: error.message });
    }
});

// GET API to fetch all tags
router.get("/", async (req, res) => {
    try {

        const tags = await getAllTags();

        res.status(200).json({ message: "Tags fetched successfully", data: {
            tags: tags
        } });

    } catch (error) {
        res.status(500).json({ message: "Error fetching tags", error: error.message });
    }
});

module.exports = router;