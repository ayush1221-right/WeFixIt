const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// Extra details that only technicians have
const technicianProfileSchema = new mongoose.Schema(
    {
        skills: [{ type: String, trim: true }],
        serviceCategories: [
            {
                type: String,
                enum: ["Electrical", "Plumbing", "Appliance Repair", "Cleaning", "Carpentry"]
            }
        ],
        experienceYears: { type: Number, default: 0, min: 0 },
        isAvailable: { type: Boolean, default: true },
        rating: {
            average: { type: Number, default: 0, min: 0, max: 5 },
            count: { type: Number, default: 0, min: 0 }
        },
        completedJobs: { type: Number, default: 0, min: 0 }
    },
    { _id: false }
);

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, "Full name is required"],
            trim: true
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [8, "Password must be at least 8 characters"],
            select: false // not returned by database queries
        },
        phone: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true
        },
        address: {
            street: { type: String, trim: true },
            city: { type: String, trim: true }
        },
        role: {
            type: String,
            enum: ["customer", "technician", "admin"],
            default: "customer"
        },
        isActive: { type: Boolean, default: true }, // account status
        technicianProfile: {
            type: technicianProfileSchema,
            default: undefined
        }
    },
    { timestamps: true }
);

// Only technicians get a technician profile
userSchema.pre("validate", function () {
    if (this.role !== "technician") {
        this.technicianProfile = undefined;
    } else if (!this.technicianProfile) {
        this.technicianProfile = {};
    }
});

// Hash the password before saving
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});

// Used at login to check the password
userSchema.methods.comparePassword = function (enteredPassword) {
    return bcrypt.compare(enteredPassword, this.password);
};

// Never include the password in API responses
userSchema.set("toJSON", {
    transform: (doc, ret) => {
        delete ret.password;
        return ret;
    }
});

module.exports = mongoose.model("User", userSchema);