require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const apiRoutes = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api", apiRoutes);

app.get("/", (req, res) => {
  res.send("Mindful API is running. The frontend lives in the /client folder.");
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server running at http://localhost:" + PORT);
  });
});
