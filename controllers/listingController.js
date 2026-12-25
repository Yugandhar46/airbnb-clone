const Listing = require("../models/listing");
const cloudinary = require("../config/cloudinary");

// Display, search, filter and sort listings
module.exports.index = async (req, res) => {
    try {
        const { search, category, sort } = req.query;

        let filter = {};

        // Search functionality
        if (search && search.trim() !== "") {
            filter.$or = [
                { title: { $regex: search.trim(), $options: "i" } },
                { location: { $regex: search.trim(), $options: "i" } },
                { country: { $regex: search.trim(), $options: "i" } }
            ];
        }

        // Category filtering
        if (category && category !== "All") {
            filter.category = {
                $regex: "^" + category + "$",
                $options: "i"
            };
        }

        // Price sorting
        let sortOption = {};

        if (sort === "low") {
            sortOption.price = 1;
        } else if (sort === "high") {
            sortOption.price = -1;
        }

        const allListings = await Listing.find(filter).sort(sortOption);

        res.render("listings/index", {
            allListings,
            search: search || "",
            category: category || "All",
            sort: sort || ""
        });

    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to load listings");
    }
};

// Display form to create listing
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new");
};

// Create a new listing
module.exports.createListing = async (req, res) => {
    try {
        const newListing = new Listing(req.body.listing);

        newListing.owner = req.user._id;

        if (req.file) {
            const result = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    { folder: "gipsey_listings" },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                );

                stream.end(req.file.buffer);
            });

            newListing.image = result.secure_url;
        }

        await newListing.save();

        res.redirect("/listings");

    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to create listing");
    }
};

// Display individual listing
module.exports.showListing = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        });

    if (!listing) {
        return res.status(404).send("Listing not found");
    }

    res.render("listings/show", { listing });
};

// Display edit form
module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
        return res.status(404).send("Listing not found");
    }

    res.render("listings/edit", { listing });
};

// Update listing
module.exports.updateListing = async (req, res) => {
    try {
        const { id } = req.params;

        const listing = await Listing.findById(id);

        if (!listing) {
            return res.status(404).send("Listing not found");
        }

        Object.assign(listing, req.body.listing);

        if (req.file) {
            const result = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    { folder: "gipsey_listings" },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                );

                stream.end(req.file.buffer);
            });

            listing.image = result.secure_url;
        }

        await listing.save();

        res.redirect(`/listings/${id}`);

    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to update listing");
    }
};

// Delete listing
module.exports.deleteListing = async (req, res) => {
    const { id } = req.params;

    await Listing.findByIdAndDelete(id);

    res.redirect("/listings");
};