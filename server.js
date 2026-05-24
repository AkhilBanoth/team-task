const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config(); // FIRST LOAD .env

const connectDB = require("./config/db");

// Create app but don't start the server when running tests
const app = express();

app.use(cors());
app.use(express.json());

// Simple health endpoint for readiness checks and tests
app.get("/", (req, res) => res.send("API Running"));
app.get("/health", (req, res) => res.json({ ok: true }));

// Mount routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "test") {
  // Connect the DB and start listening in non-test environments
  connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
  });
}

module.exports = app;