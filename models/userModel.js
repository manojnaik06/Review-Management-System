const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
   name: {
        type: String
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ["CONTRIBUTOR", "REVIEWER"],
        required: true
    },
    password: {
        type: String,
        required: true
    }
})

const User = mongoose.model("User",userSchema)

module.exports = User