const User = require("../models/User");
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = new User({
      name,
      email,
      password,
      role: "both" // 👈 user can do both
    });

    await user.save();

    res.json({ message: "Registered successfully" });

  } catch (err) {
    res.status(500).json({ message: "Error registering" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Login attempt:", email);


    // 🔍 Find user
    const user = await User.findOne({ email });

    // ❌ USER NOT FOUND
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // ❌ WRONG PASSWORD
    if (user.password !== password) {
      return res.status(401).json({
        message: "Invalid password"
      });
    }

    // ✅ SUCCESS
    res.status(200).json({
      message: "Login successful",
      user
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error); // 🔥 VERY IMPORTANT
    res.status(500).json({
      message: "Server error"
    });
  }
};