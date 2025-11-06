const mongoose = require("mongoose");

// Define the schema for a user
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    age: { type: Number, required: true },
});

// Export the model so we can use it in server.js
module.exports = mongoose.model("User", userSchema);
