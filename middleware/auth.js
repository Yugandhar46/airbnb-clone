const Listing = require("../models/listing");

// Check whether user is logged in
module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        return res.redirect("/login");
    }

    next();
};

// Check whether logged-in user owns the listing
module.exports.isOwner = async (req, res, next) => {
    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        return res.status(404).send("Listing not found");
    }

    if (!listing.owner || !listing.owner.equals(req.user._id)) {
        return res.status(403).send("You are not authorized to perform this action.");
    }

    next();
};