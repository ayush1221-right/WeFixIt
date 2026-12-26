const User = require("../models/User");

module.exports = async (req, res) => {
    try {
        const data = req.body || {};
        // nobody can sign up as admin
        const role = data.role === "technician" ? "technician" : "customer";
        const { fullName, email, password, phone, address, technicianProfile } = data;

        const user = await User.create({ fullName, email, password, phone, address, technicianProfile, role });
        res.status(201).json({ success: true, message: "Account created", user });
    } catch (error) {
        const message = error.code === 11000 ? "Email is already registered" : error.message;
        res.status(400).json({ success: false, message });
    }
};