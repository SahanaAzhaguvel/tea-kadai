const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId, 
        ref: "User",
        required: true
    },
    items: [
        {   
            menuItem :{
                type: mongoose.Schema.Types.ObjectId,
                ref: "MenuItem",
                required: true
            },

            name : {
                type: String, 
                required: true
            },

            price: {
                type: Number, 
                required: true
            },
            quantity: {
                type: Number,
                required:true
            }

        }
    ],
    totalAmount : {type: Number, required: true},
    orderType: {type: String, required: true, enum: ["dine-in", "takeaway"]},
    status : {type: String, enum:["pending", "preparing", "ready", "completed"], required: true},
    paymentStatus : {type: String, enum:["pending", "paid", "failed"], required: true},
    paymentMethod: {type: String, enum:["UPI", "Cash"]}
    

}, {timestamps:true});

module.exports = mongoose.model("Order", orderSchema);