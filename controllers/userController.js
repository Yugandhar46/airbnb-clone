const User = require("../models/user");
const bcrypt = require("bcrypt");

// Display signup page
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup");
};

// Register new user
module.exports.signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check whether email already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).send("Email already registered!");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create new user
        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.redirect("/login");

    } catch (error) {
        console.error(error);
        res.status(500).send("Registration failed!");
    }
};

// Display login page
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login");
};

// Logout user
module.exports.logout = (req, res, next) => {
    req.logout((error) => {
        if (error) {
            return next(error);
        }

        res.redirect("/");
    });
};