const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  // Check if the token exists in the Headers
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Get token from header (it looks like "Bearer eyJhbG...")
      token = req.headers.authorization.split(" ")[1];

      // Verify token using your Secret Key from .env
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from the database (but don't include the password)
      req.user = await User.findById(decoded.id).select("-password");

      next(); // Move on to the actual logic (like adding a favorite)
    } catch (error) {
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "No token, authorization denied" });
  }
};

module.exports = { protect };
