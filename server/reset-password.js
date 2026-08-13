require("dotenv").config({ path: "./server/.env" });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/user");

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const email = "alice@example.com";
    const newPassword = "AliceDev2026!";

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      console.log(`No user found for ${email}`);
      return;
    }

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    console.log(`Password reset successfully for ${email}`);
  } catch (error) {
    console.error("Password reset failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

resetPassword();
