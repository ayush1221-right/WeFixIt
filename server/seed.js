
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");

// 10 dummy customers
const customers = [
    ["Aarav Sharma", "aarav.customer@example.com", "9800000001", "Baneshwor"],
    ["Sita Thapa", "sita.customer@example.com", "9800000002", "Koteshwor"],
    ["Rohan Karki", "rohan.customer@example.com", "9800000003", "Lalitpur"],
    ["Nisha Gurung", "nisha.customer@example.com", "9800000004", "Thamel"],
    ["Prabin Shrestha", "prabin.customer@example.com", "9800000005", "Maharajgunj"],
    ["Anisha Rai", "anisha.customer@example.com", "9800000006", "Boudha"],
    ["Suman Tamang", "suman.customer@example.com", "9800000007", "Kalanki"],
    ["Puja Adhikari", "puja.customer@example.com", "9800000008", "Chabahil"],
    ["Bibek Lama", "bibek.customer@example.com", "9800000009", "Patan"],
    ["Ritika KC", "ritika.customer@example.com", "9800000010", "New Road"]
];

// 20 dummy technicians
const technicians = [
    {
        name: "Ramesh Electrical",
        email: "ramesh.tech@example.com",
        phone: "9810000001",
        city: "Baneshwor",
        category: "Electrical",
        skills: ["Wiring", "Switch Repair", "Lighting Installation"],
        experience: 7, rating: 4.8, ratingCount: 45, jobs: 62
    },
    {
        name: "Suresh Karki",
        email: "suresh.tech@example.com",
        phone: "9810000002",
        city: "Koteshwor",
        category: "Electrical",
        skills: ["Circuit Repair", "Fan Installation"],
        experience: 5, rating: 4.5, ratingCount: 32, jobs: 40
    },
    {
        name: "Manoj Thapa",
        email: "manoj.tech@example.com",
        phone: "9810000003",
        city: "Lalitpur",
        category: "Electrical",
        skills: ["House Wiring", "Electrical Troubleshooting"],
        experience: 9, rating: 4.9, ratingCount: 70, jobs: 95
    },
    {
        name: "Deepak Gurung",
        email: "deepak.tech@example.com",
        phone: "9810000004",
        city: "Thamel",
        category: "Plumbing",
        skills: ["Pipe Leakage", "Tap Repair", "Drain Cleaning"],
        experience: 6, rating: 4.7, ratingCount: 38, jobs: 55
    },
    {
        name: "Bikash Shrestha",
        email: "bikash.tech@example.com",
        phone: "9810000005",
        city: "Maharajgunj",
        category: "Plumbing",
        skills: ["Bathroom Plumbing", "Water Tank Repair"],
        experience: 8, rating: 4.6, ratingCount: 50, jobs: 73
    },
    {
        name: "Santosh Rai",
        email: "santosh.tech@example.com",
        phone: "9810000006",
        city: "Boudha",
        category: "Plumbing",
        skills: ["Leak Detection", "Pipe Installation"],
        experience: 4, rating: 4.3, ratingCount: 20, jobs: 29
    },
    {
        name: "Nabin Tamang",
        email: "nabin.tech@example.com",
        phone: "9810000007",
        city: "Kalanki",
        category: "Appliance Repair",
        skills: ["Washing Machine Repair", "Motor Repair"],
        experience: 7, rating: 4.8, ratingCount: 42, jobs: 68
    },
    {
        name: "Kiran Adhikari",
        email: "kiran.tech@example.com",
        phone: "9810000008",
        city: "Chabahil",
        category: "Appliance Repair",
        skills: ["Refrigerator Repair", "Cooling System Repair"],
        experience: 5, rating: 4.5, ratingCount: 31, jobs: 44
    },
    {
        name: "Prakash Lama",
        email: "prakash.tech@example.com",
        phone: "9810000009",
        city: "Patan",
        category: "Appliance Repair",
        skills: ["Microwave Repair", "Washing Machine Maintenance"],
        experience: 10, rating: 4.9, ratingCount: 65, jobs: 88
    },
    {
        name: "Hari KC",
        email: "hari.tech@example.com",
        phone: "9810000010",
        city: "New Road",
        category: "Appliance Repair",
        skills: ["Air Conditioner Repair", "Refrigerator Servicing"],
        experience: 6, rating: 4.6, ratingCount: 36, jobs: 51
    },
    {
        name: "Rajesh Bhandari",
        email: "rajesh.tech@example.com",
        phone: "9810000011",
        city: "Baneshwor",
        category: "Carpentry",
        skills: ["Furniture Repair", "Door Installation"],
        experience: 8, rating: 4.7, ratingCount: 48, jobs: 70
    },
    {
        name: "Dipesh Magar",
        email: "dipesh.tech@example.com",
        phone: "9810000012",
        city: "Koteshwor",
        category: "Carpentry",
        skills: ["Cabinet Making", "Wood Polishing"],
        experience: 5, rating: 4.4, ratingCount: 25, jobs: 36
    },
    {
        name: "Milan Shahi",
        email: "milan.tech@example.com",
        phone: "9810000013",
        city: "Lalitpur",
        category: "Carpentry",
        skills: ["Furniture Assembly", "Wooden Door Repair"],
        experience: 11, rating: 4.9, ratingCount: 72, jobs: 101
    },
    {
        name: "Ashish Poudel",
        email: "ashish.tech@example.com",
        phone: "9810000014",
        city: "Thamel",
        category: "Carpentry",
        skills: ["Shelf Installation", "Furniture Restoration"],
        experience: 3, rating: 4.2, ratingCount: 15, jobs: 20
    },
    {
        name: "Sunil Khadka",
        email: "sunil.tech@example.com",
        phone: "9810000015",
        city: "Maharajgunj",
        category: "Cleaning",
        skills: ["Deep Cleaning", "Kitchen Cleaning"],
        experience: 6, rating: 4.7, ratingCount: 40, jobs: 58
    },
    {
        name: "Bishal Gurung",
        email: "bishal.tech@example.com",
        phone: "9810000016",
        city: "Boudha",
        category: "Cleaning",
        skills: ["Bathroom Cleaning", "Move-in Cleaning"],
        experience: 4, rating: 4.4, ratingCount: 22, jobs: 31
    },
    {
        name: "Sagar Thapa",
        email: "sagar.tech@example.com",
        phone: "9810000017",
        city: "Kalanki",
        category: "Cleaning",
        skills: ["Sofa Cleaning", "Carpet Cleaning"],
        experience: 9, rating: 4.8, ratingCount: 55, jobs: 79
    },
    {
        name: "Amit Shrestha",
        email: "amit.tech@example.com",
        phone: "9810000018",
        city: "Chabahil",
        category: "Cleaning",
        skills: ["Office Cleaning", "Window Cleaning"],
        experience: 5, rating: 4.5, ratingCount: 29, jobs: 42
    },
    {
        name: "Niraj Rai",
        email: "niraj.tech@example.com",
        phone: "9810000019",
        city: "Patan",
        category: "Electrical",
        skills: ["Inverter Installation", "Electrical Maintenance"],
        experience: 12, rating: 4.9, ratingCount: 85, jobs: 120
    },
    {
        name: "Ujjwal Lama",
        email: "ujjwal.tech@example.com",
        phone: "9810000020",
        city: "New Road",
        category: "Plumbing",
        skills: ["Water Heater Installation", "Pipe Repair"],
        experience: 7, rating: 4.6, ratingCount: 39, jobs: 57
    }
];

const seedUsers = async () => {
    try {
        console.log("Starting WeFixIt seeder...");

        await connectDB();

        const password = "TestPass123!";

        const users = [
            ...customers.map(([fullName, email, phone, city]) => ({
                fullName,
                email,
                phone,
                password,
                role: "customer",
                address: { city, street: "Test Street" }
            })),

            ...technicians.map((tech) => ({
                fullName: tech.name,
                email: tech.email,
                phone: tech.phone,
                password,
                role: "technician",
                address: { city: tech.city, street: "Test Street" },
                technicianProfile: {
                    skills: tech.skills,
                    serviceCategories: [tech.category],
                    experienceYears: tech.experience,
                    isAvailable: true,
                    rating: {
                        average: tech.rating,
                        count: tech.ratingCount
                    },
                    completedJobs: tech.jobs
                }
            })),

            {
                fullName: "WeFixIt Admin",
                email: "admin@example.com",
                phone: "9810000099",
                password,
                role: "admin",
                address: { city: "Kathmandu", street: "Test Office" }
            }
        ];

        let inserted = 0;
        let repaired = 0;

        for (const userData of users) {
            const existingUser = await User.findOne({
                email: userData.email
            }).select("+password");

            if (existingUser) {
                // These emails are reserved for development test accounts.
                existingUser.password = password;
                await existingUser.save();
                repaired++;
            } else {
                await User.create(userData);
                inserted++;
            }
        }

        console.log("\nSeeding completed successfully!");
        console.log("New accounts:", inserted);
        console.log("Passwords repaired:", repaired);
        console.log("Total test accounts:", users.length);

    } catch (error) {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
        }
    }
};

seedUsers();
