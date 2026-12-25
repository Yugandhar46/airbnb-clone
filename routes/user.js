const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const passport = require("../config/passport");

// Signup page
router.get("/signup", userController.renderSignupForm);

// Register user
router.post("/signup", userController.signup);

// Login page
router.get("/login", userController.renderLoginForm);

// Authenticate user
router.post(
    "/login",
    passport.authenticate("local", {
        failureRedirect: "/login"
    }),
    (req, res) => {
        res.redirect("/");
    }
);

// Logout
router.get("/logout", userController.logout);

module.exports = router;