require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database");

const app = express();

connectDB();

app.use(express.json());

app.use("/restaurants", require("./routes/restaurantRoutes"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));