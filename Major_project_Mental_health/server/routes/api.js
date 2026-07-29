const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Entry = require("../models/Entry");
const Book = require("../models/Book");

// ---------- Auth / login ----------
router.post("/login", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ success: false, message: "Name and email are required." });
    }

    let user = await User.findOne({ email: email });

    if (!user) {
      user = await User.create({ name: name, email: email });
    }

    res.json({ success: true, name: user.name, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error during login." });
  }
});

// ---------- Doctors (static directory, same as original) ----------
router.get("/doctors", (req, res) => {
  const doctors = [
    { name: "Dr. Sanjay Jain", address: "140, Gopalpura Bypass Rd, Keshav Vihar, Arjun Nagar, Jaipur", hours: "Mon-Sat: 9:30 AM - 4:00 PM | Sunday: Closed" },
    { name: "Dr. Gaurav Rajender", address: "B-2, Govind Marg, Saket Colony, Raja Park, Jaipur", hours: "Daily: 2:00 PM - 9:00 PM" },
    { name: "Dr. Shri Niwash Jangir", address: "Pink Vinayak Hospital, Dhuleshwar Garden, C Scheme, Jaipur", hours: "Open 24 hours" },
    { name: "Dr. Kapil Sharma", address: "Shobha Nursing Home, Tara Nagar, Jhotwara, Jaipur", hours: "Mon-Sat: 10:00 AM - 1:00 PM, 3:00 PM - 7:30 PM | Sunday: Closed" },
    { name: "Dr. Vijay Choudhary", address: "Agrasen Nagar, Kalwar Rd, Jhotwara, Jaipur", hours: "Mon-Sat: 5:30 PM - 8:00 PM | Sunday: Closed" }
  ];
  res.json(doctors);
});

// ---------- Journal entries ----------
router.post("/entries", async (req, res) => {
  try {
    const { email, mood, text, tags } = req.body;

    if (!email || !mood || !text) {
      return res.status(400).json({ success: false, message: "Missing required entry fields." });
    }

    await Entry.create({ email, mood, text, tags: tags || [] });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error while saving entry." });
  }
});

router.get("/entries/:email", async (req, res) => {
  try {
    const entries = await Entry.find({ email: req.params.email });
    res.json(entries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error while fetching entries." });
  }
});

// ---------- Peaceful Reads (books) ----------
router.get("/books", async (req, res) => {
  try {
    const books = await Book.find({});
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error while fetching books." });
  }
});

router.post("/books", async (req, res) => {
  try {
    const { name, price, image, description, alreadyRead } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: "Book name is required." });
    }

    const book = await Book.create({
      name,
      price: price || 0,
      image: image || "",
      description: description || "",
      alreadyRead: !!alreadyRead
    });

    res.json({ success: true, book });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error while adding book." });
  }
});

// Update a book (e.g. toggle "already read", or edit any field)
router.put("/books/:id", async (req, res) => {
  try {
    const updated = await Book.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Book not found." });
    }

    res.json({ success: true, book: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error while updating book." });
  }
});

router.delete("/books/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error while deleting book." });
  }
});

module.exports = router;
