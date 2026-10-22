const express = require("express");
const cors = require("cors");
const pool = require("./src/config/db");
const bookRoutes = require("./src/routes/bookRoutes");
const app = express();
const PORT = 5000;
const categoryRoutes = require("./src/routes/categoryRoutes");
app.use(cors());
app.use(express.json());
app.use("/api/books", bookRoutes);
app.use("/api/categories", categoryRoutes);
// Test API
app.get("/", (req, res) => {
res.status(200).json({
success: true,
message: "Online Book Store API is running"
});
});

// Start server after checking MySQL connection
async function startServer() {
try {
const connection = await pool.getConnection();


    await connection.ping();
    connection.release();

    console.log("MySQL Connected Successfully");

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
} catch (error) {
    console.error("Server startup failed:", error.message);
}


}

startServer();
