const express = require("express");
const router = express.Router();
// 1. Double check these names match the controller!
const { addFavorite, getFavorites } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

// 2. If line 10 looks like this, make sure 'getFavorites' isn't undefined
router.get("/favorites", protect, getFavorites);
router.post("/favorites", protect, addFavorite);

module.exports = router;
