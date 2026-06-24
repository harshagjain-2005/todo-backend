require("dotenv").config();

const express = require("express");
const todos = require("./data/todos");
const todoRoutes = require("./routes/todoRoutes");
const connectDB = require("./config/db");
const errorHandler =
  require("./middleware/errorMiddleware");
const asyncHandler = require("express-async-handler");

// Connect to MongoDB
connectDB();

const app = express();

app.use(express.json());
app.use("/todos", todoRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Todo Backend Running");
});


app.get("/about", (req, res) => {
  res.json({
    name: "Todo Backend API",
    version: "1.0"
  });
});



app.get("/hello/:name", (req, res) => {
    const name = req.params.name;

    res.json({
        message: `Hello ${name}`
    });
});

app.get("/student/:usn", (req, res) => {
    res.json(req.params);
});

app.use(errorHandler);




