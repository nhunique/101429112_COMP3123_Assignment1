const express = require("express");
const routerUser = express.Router();
const bcrypt = require("bcrypt");
const UserModel = require("../models/user"); 

// Middleware to parse JSON
routerUser.use(express.json());

/**
 * @route   POST /api/v1/user/signup
 * @desc    Create a new user
 * @access  Public
 */
routerUser.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // validation
    if (!username || !email || !password) {
      return res.status(400).json({ status: false, message: "All fields are required" });
    }

    // Check if user already exists
    const existingUser = await UserModel.findOne({
      $or: [{ username }, { email }],
    });
    if (existingUser) {
      return res.status(400).json({ status: false, message: "User already exists" });
    }

    // Hash password before saving
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const newUser = new UserModel({
      username,
      email,
      password: hashedPassword,
      created_at: new Date(),
    });

    await newUser.save();

    res.status(201).json({
      message: "User created successfully",
       user: {
        user_id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: false, message: "Server Error" });
  }
});

/**
 * @route   POST /api/v1/user/login
 * @desc    Login with username/email and password
 * @access  Public
 */
routerUser.post("/login", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Must have either username or email
    if ((!username && !email) || !password) {
      return res.status(400).json({ status: false, message: "Missing credentials" });
    }

    // Find user by username or email
    const user = await UserModel.findOne({
      $or: [{ username }, { email }],
    });

    if (!user) {
      return res.status(400).json({ status: false, message: "User not found" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ status: false, message: "Invalid password" });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: false, message: "Server Error" });
  }
});


module.exports = routerUser;
