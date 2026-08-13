const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

const Admin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    await User.deleteOne({ email: "admin@example.com" });

    const admin = new User({
      fullName: "System Admin",
      email: "admin@test.com",
      password: "admin123!",
      role: "admin",
      division: "Admin",
      year: "1",
    });

    await admin.save();

    console.log("Admin user created successfully!");
    console.log("Email: admin@test.com");
    console.log("Password: admin123!");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding admin:", error);
    process.exit(1);
  }
};

Admin();