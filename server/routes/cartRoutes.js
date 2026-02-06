const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

// 🔒 Protected Cart Route
router.get("/cart", auth, (req, res) => {
  res.json({
    message: "Cart data",
    user: req.user   // comes from JWT
  });
});

module.exports = router;