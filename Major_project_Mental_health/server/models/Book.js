const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    image: { type: String, default: "" },
    description: { type: String, default: "" },
    alreadyRead: { type: Boolean, default: false }
  },
  { versionKey: false }
);

module.exports = mongoose.model("Book", bookSchema);
