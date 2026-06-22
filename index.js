const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");

const userRoute = require("./routes/user");
const urlRoute = require("./routes/url");

const app = express();
const PORT = 8001;

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/short-url")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// Middleware
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/user", userRoute);
app.use("/url", urlRoute);

// Redirect home to login
app.get("/", (req, res) => res.redirect("/user/login"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
