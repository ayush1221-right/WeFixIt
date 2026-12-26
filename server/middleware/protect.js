const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res, next) => {
    try {
        const { id } = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
        const user = await User.findById(id);
        if (!user || !user.isActive) throw new Error("Not allowed");
        req.user = user;
        next();
    } catch {
        res.status(401).json({ success: false, message: "Please log in" });
    }
};