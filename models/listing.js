const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    image: {
        type: String,
        default: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
    },

    price: {
        type: Number,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    country: {
        type: String,
        required: true
    },

    category: {
        type: String,
        default: "Popular"
    },

    // Listing owner
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    // Property reviews
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Review"
        }
    ]

}, { timestamps: true });

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;