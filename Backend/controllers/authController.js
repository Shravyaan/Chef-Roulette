const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// SIGNUP: Create a new user in MongoDB
exports.signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // 1. Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ msg: "Email already registered" });

    // 2. Create the user (The password hashes automatically in our Model)
    const user = await User.create({ username, email, password });

    res.status(201).json({ msg: "Success! User saved to MongoDB." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// LOGIN: Verify credentials and send a "VIP Pass" (Token)
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");

  if (user && (await bcrypt.compare(password, user.password))) {
    // USE THE SECRET FROM .ENV HERE
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET, // <-- THIS PULLS FROM .ENV
      { expiresIn: "1d" },
    );

    res.json({
      token,
      username: user.username,
      message: "Welcome to Chef-Roulette!",
    });
  } else {
    res.status(401).json({ message: "Invalid Email or Password" });
  }
};
