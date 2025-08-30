const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const goalRoutes = require("./routes/goalRoutes");

// initialize the express application
const app = express();

const port = process.env.PORT || 2468;

app.use(cors());

// middleware
app.use(express.json());

// Route middleware
app.use("/api/goals", goalRoutes);

const door = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  console.log("Database connected Successfully");

  app.listen(port, () => {
    console.log(`Server is runing on PORT ${port}`);
  });
};

door();

//afedayo
//RyivRH3J1NYFy1Bj
//mongodb+srv://afedayo:RyivRH3J1NYFy1Bj@cluster0.iifpgpr.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
// https://goal-front-end.vercel.app/
