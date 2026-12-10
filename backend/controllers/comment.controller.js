const Comment = require('../models/Comment');

// Create a new comment
async function createComment(commentData) {
    try {
        const newComment = new Comment(commentData);
        const savedComment = await newComment.save();
        return savedComment;
    } catch (error) {
        throw new Error(error.message);
    }
}

// Get comments by lead ID
async function getCommentsByLeadId(leadId) {
    try {
        const comments = await Comment.find({ lead: leadId });
        return comments;
    } catch (error) {
        throw error;
    }
}

module.exports = {
    createComment,
    getCommentsByLeadId
};