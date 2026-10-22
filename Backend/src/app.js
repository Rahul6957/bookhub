const express = require("express");
const cors = require("cors");
const bookRoutes = require("./routes/bookRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
res.json({
success: true,
message: "Online Book Store API is running"
});
});

// Book routes
app.use("/api/books", bookRoutes);

// Handle invalid routes
app.use((req, res) => {
res.status(404).json({
success: false,
message: "Route not found"
});
});

module.exports = app;
