const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

const app = express();

// Import routes
const userRouter = require("./routes/user");
const empRouter = require("./routes/employee");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
const DB_CONNECTION_STRING =
  process.env.DB_CONNECTION_STRING ||
  "mongodb+srv://admin:admin@cluster0.md0sx7e.mongodb.net/COMP3123_Assigmnent01?retryWrites=true&w=majority&appName=Cluster0";

mongoose
  .connect(DB_CONNECTION_STRING, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/emp", empRouter);

// Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/home.html"));
});

// Simulated error route
app.get("/error", (req, res, next) => {
  const err = new Error("Something went wrong!");
  next(err); // Pass error to error-handling middleware
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("<h1>Server Error</h1>");
});

// Start server
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`🚀 Web Server is listening at port ${PORT}`);
});
