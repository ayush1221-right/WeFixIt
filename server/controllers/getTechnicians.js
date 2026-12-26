
const User = require("../models/User");

module.exports = async (req, res) => {
    try {
        const technicians = await User.find({
            role: "technician",
            isActive: true
        })
            .select("fullName address technicianProfile")
            .sort({ createdAt: -1 })
            .lean();

        res.status(200).json({
            success: true,
            count: technicians.length,
            technicians
        });

    } catch (error) {
        console.error("Fetching technicians failed:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch technicians"
        });
    }
};
