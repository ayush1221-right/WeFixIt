const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res) => {
    const { email, password } = req.body || {};
    const user = await User.findOne({ email: String(email).toLowerCase() }).select("+password");

    if (!user || !(await user.comparePassword(String(password)))) {
        return res.status(401).json({ success: false, message: "Invalid email or password" });
    }
    if (!user.isActive) {
        return res.status(403).json({ success: false, message: "Account is deactivated" });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    });
    res.json({ success: true, message: "Login successful", user });
};