const express = require("express");
const router = express.Router();

const {
createComment, getCommentsByLeadId
} = require("../controllers/comment.controller");

// POST API to create a new comment for a specific lead
router.post("/:id/comments", async (req, res) => {
    try {

        const commentData = {
            lead: req.params.id,
            author: req.body.author,
            commentText: req.body.commentText,
        };

        const comment = await createComment(commentData);

        res.status(201).json({ message: "Comment added successfully", data: {
            comment: comment
        } });

    } catch (error) {
        res.status(500).json({ message: "Error adding comment", error: error.message });
    }
} );

// GET API to fetch comments for a specific lead
router.get("/:id/comments", async (req, res) => {
    try {
        const comments = await getCommentsByLeadId(req.params.id);

        res.status(200).json({ message: "Comments fetched successfully", data: {
            comments: comments
        } });

    } catch (error) {
        res.status(500).json({ message: "Error fetching comments", error: error.message });
    }
} );

module.exports = router;