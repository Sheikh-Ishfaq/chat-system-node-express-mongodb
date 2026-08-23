const mongoose = require("mongoose");
require("dotenv").config();

const chatSchema = new mongoose.Schema({
  from: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    default: "Empty message was sent",
  },
  created_at: {
    type: Date,
    default: Date.now(),
  },
});

const chat = mongoose.model("chat", chatSchema);

module.exports = chat;
