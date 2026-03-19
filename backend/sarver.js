const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const MongoDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

MongoDB();


const taskRoutes = require("./routes/routes");
const authRoutes = require("./routes/authroutes");

app.use("/api/tasks", taskRoutes);
app.use("/api/auth", authRoutes);



app.listen(5000, () => {
  console.log("Server running ");
});
