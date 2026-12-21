const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema({
    name: {type: String, required: true},
    category: {type:String, required: true, enum: ["Tea", "Snacks"]},
    price: {type:Number, required: true},
    image: {type:String},
    description: {type:String},
    available: {type:Boolean, required: true}
});

module.exports = mongoose.model("MenuItem", menuSchema);