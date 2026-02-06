// const router = require("express").Router();
// const { register, login } = require("../controllers/authController");

// router.post("/register", register);
// router.post("/login", login);

// module.exports = router;
const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

let otpStore = {}; // temp (use DB or Redis in prod)

// Send OTP
router.post("/send-otp", (req, res) => {
  const { phone } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);

  otpStore[phone] = otp;
  console.log("OTP:", otp); // SMS gateway later

  res.json({ message: "OTP sent successfully" });
});

// Verify OTP
router.post("/verify-otp", (req, res) => {
  const { phone, otp } = req.body;

  if (otpStore[phone] == otp) {
    const token = jwt.sign({ phone }, "SECRET_KEY", {
      expiresIn: "1d",
    });

    delete otpStore[phone];
    res.json({ token });
  } else {
    res.status(400).json({ message: "Invalid OTP" });
  }
});

module.exports = router;