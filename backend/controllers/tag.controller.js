const Tag = require("../models/Tag");

// Create a new tag in the database
async function createTag(tagData) {
    try {

        const newTag = new Tag(tagData);
        const savedTag = await newTag.save();
        return savedTag;

    } catch (error) {
        throw error;
    }
}

// Get all tags from the database
async function getAllTags() {
    try {

        const allTags = await Tag.find();
        return allTags;

    } catch (error) {
        throw error;
    }
}

module.exports = {
    createTag,
    getAllTags
};