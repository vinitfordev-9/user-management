const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const userRoutes=require('./routes/userRoutes')

const app = express();
const PORT = 3000;

connectDB();
app.use(cors());
app.use(express.json());
app.use(userRoutes)

app.listen(PORT, () => {
  console.log(`The Port is running on ${PORT}`);
});
