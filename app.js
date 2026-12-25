require("dotenv").config();
const userRoutes = require("./routes/user");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const passport = require("./config/passport");
const methodOverride = require("method-override");
const listingRoutes = require("./routes/listing");
const reviewRoutes = require("./routes/review");
const express = require("express");
const mongoose = require("mongoose");
const app = express();

// EJS configuration
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.use(methodOverride("_method"));

// Session configuration
app.use(session({
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URL,
        collectionName: "sessions"
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000
    }
}));

// Passport configuration
app.use(passport.initialize());
app.use(passport.session());

// Make logged-in user available in all EJS pages
app.use((req, res, next) => {
    res.locals.currentUser = req.user;
    next();
});

// Listing Routes
app.use("/listings/:id/reviews", reviewRoutes);
app.use("/listings", listingRoutes);
app.use("/", userRoutes);

// Home route
app.get("/", (req, res) => {
    res.render("home");
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log("Connected to MongoDB successfully!");

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Gipsey is running at http://localhost:${PORT}`);
        });
       
    })
    .catch((error) => {
        console.log("MongoDB connection failed:", error.message);
    });