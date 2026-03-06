const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const connectDB = require("./config/db");
const leadRoutes = require("./routes/leadRoutes"); // <--- import leads route

const app = express();

// connect database
connectDB();

app.use(cors());
app.use(bodyParser.json());

// API Routes
app.use("/api/leads", leadRoutes);  // <--- register route

// test root
app.get("/", (req, res) => {
  res.send("CRM API Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});