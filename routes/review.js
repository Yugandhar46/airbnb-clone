const express = require("express");
const router = express.Router({ mergeParams: true });

const reviewController = require("../controllers/reviewController");
const { isLoggedIn } = require("../middleware/auth");

// Add a review
router.post(
    "/",
    isLoggedIn,
    reviewController.createReview
);

// Delete a review
router.delete(
    "/:reviewId",
    isLoggedIn,
    reviewController.deleteReview
);

module.exports = router;