const mongoose = require("mongoose");

const entrySchema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    mood: { type: String, required: true },
    text: { type: String, required: true },
    tags: { type: [String], default: [] }
  },
  { versionKey: false }
);

module.exports = mongoose.model("Entry", entrySchema);
