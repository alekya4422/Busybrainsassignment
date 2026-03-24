const router = require("express").Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Register
router.post("/register", async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10);
  const user = new User({...req.body, password: hash});
  await user.save();
  res.send("User created");
});

// Login
router.post("/login", async (req, res) => {
  const user = await User.findOne({username: req.body.username});
  const valid = await bcrypt.compare(req.body.password, user.password);

  if (!valid) return res.send("Invalid credentials");

  const token = jwt.sign({id: user._id, role: user.role}, "secret");
  res.json({token, role: user.role});
});

module.exports = router;