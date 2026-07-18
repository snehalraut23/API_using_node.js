const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(express.json());

// Routes
app.use("/api", require("./routes/authRoutes"));
app.use("/api/admin", require("./routes/productRoutes"));
app.use("/api/product", require("./routes/cartRoutes"));

app.get("/", (req, res) => {
  res.send("Welcome to E-Commerce API");
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});