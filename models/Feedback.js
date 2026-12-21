const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
    name: {type:String},
    message: {type: String, required: true},
    rating: {type: Number}
}, {timestamps : true});

module.exports = mongoose.model("Feedback", feedbackSchema);
