const User = require("../models/User");

// 1. Define addFavorite
const addFavorite = async (req, res) => {
  try {
    const { recipeId } = req.body;
    const user = await User.findById(req.user.id);
    if (!user.favorites.includes(recipeId)) {
      user.favorites.push(recipeId);
      await user.save();
    }
    res.status(200).json(user.favorites);
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
};

// 2. Define getFavorites (Check spelling!)
const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json(user.favorites);
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
};

// 3. Export them at the very bottom
module.exports = { getFavorites, addFavorite };
