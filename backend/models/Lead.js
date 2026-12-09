const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Lead name is required"],
    },

    source: {
        type: String,
        required: [true, "Lead source is required"],
        enum: ["Website", "Referral", "Cold Call", "Advertisement", "Email", "Other"],
    },

    salesAgent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SalesAgent",
        required: [true, "Sales agent is required"],
    },

    status: {
        type: String,
        enum: ["New", "Contacted", "Qualified", "Proposal Sent", "Closed"],
        default: "New",
    },

    tags: {
        type: [String],
        default: [],
    },

    timeToClose: {
        type: Number,
        required: [true, "Time to close is required"],
        min: [1, "Time to close must be at least 1 day"],
        validate: {
            validator: Number.isInteger,
            message: "Time to close must be a whole number",
        },
    },

    priority: {
        type: String,
        enum: ["High", "Medium", "Low"],
        default: "Medium",
    },

    createdAt: {
        type: Date,
        default: Date.now,
    },

    updatedAt: {
        type: Date,
        default: Date.now,
    },

    closedAt: {
        type: Date,
    },
});

// Update updatedAt whenever the lead is saved
leadSchema.pre("save", function () {
    this.updatedAt = new Date();

    if (this.isModified("status") && this.status === "Closed" && !this.closedAt) {
        this.closedAt = new Date();
    }

    if (this.isModified("status") && this.status !== "Closed") {
        this.closedAt = undefined;
    }
});

const Lead = mongoose.model("Lead", leadSchema);

module.exports = Lead;
