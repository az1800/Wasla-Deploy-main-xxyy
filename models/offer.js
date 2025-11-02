const mongoose = require("mongoose");

const OfferSchema = new mongoose.Schema({
    sender: { type: mongoose.Schema.Types.ObjectId, ref: "User" },// this is the firm 
    request: { type: mongoose.Schema.Types.ObjectId, ref: "Request" },
    askedPrice: Number, 
    description: String,
    deadline: { type: Date, default: null },
    status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },

}, { timestamps: true });

module.exports = mongoose.model("Offer", OfferSchema);


   //askedPrice: Number,