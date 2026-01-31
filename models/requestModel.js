const mongoose = require("mongoose")

const requestSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["PENDING", "APPROVED", "REJECTED"],
        default: "PENDING"
    },
    resubmissionCount: {
        type: Number,
        default: 0
    },
    requestedOn: {
        type: Date,
        default: Date.now
    },
    actionTakenOn: {
        type: Date
    },
    requestedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    requestedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
})
const Request = mongoose.model("Request", requestSchema)
module.exports = Request