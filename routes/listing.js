const express = require("express");
const router = express.Router();

const listingController = require("../controllers/listingController");
const { isLoggedIn, isOwner } = require("../middleware/auth");
const upload = require("../middleware/upload");

// Display all listings
router.get("/", listingController.index);

// Show form to create a new listing
router.get("/new", isLoggedIn, listingController.renderNewForm);

// Create listing with image upload
router.post("/", isLoggedIn, upload.single("listing[image]"), listingController.createListing);

// Show edit form - Owner only
router.get("/:id/edit", isLoggedIn, isOwner, listingController.renderEditForm);

// Update listing with image upload - Owner only
router.put("/:id", isLoggedIn, isOwner, upload.single("listing[image]"), listingController.updateListing);

// Delete listing - Owner only
router.delete("/:id", isLoggedIn, isOwner, listingController.deleteListing);

// Display individual listing
router.get("/:id", listingController.showListing);

module.exports = router;