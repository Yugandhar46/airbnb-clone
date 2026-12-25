const Listing = require("../models/listing");
const Review = require("../models/review");

// Create a new review
module.exports.createReview = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).send("Listing not found");
        }

        const newReview = new Review(req.body.review);

        newReview.author = req.user._id;

        await newReview.save();

        listing.reviews.push(newReview._id);

        await listing.save();

        res.redirect(`/listings/${listing._id}`);

    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to submit review");
    }
};


// Delete a review
module.exports.deleteReview = async (req, res) => {
    try {
        const { id, reviewId } = req.params;

        const listing = await Listing.findById(id);

        if (!listing) {
            return res.status(404).send("Listing not found");
        }

        const review = await Review.findById(reviewId);

        if (!review) {
            return res.status(404).send("Review not found");
        }

        // Check review ownership
        if (!review.author.equals(req.user._id)) {
            return res.status(403).send(
                "You are not authorized to delete this review."
            );
        }

        await Listing.findByIdAndUpdate(id, {
            $pull: { reviews: reviewId }
        });

        await Review.findByIdAndDelete(reviewId);

        res.redirect(`/listings/${id}`);

    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to delete review");
    }
};