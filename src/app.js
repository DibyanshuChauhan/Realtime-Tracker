const express = require("express");
const path = require("path");

const app = express();

// Serve static files from src/public
app.use(express.static(path.join(__dirname, "public")));

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Home Route
app.get("/", (req, res) => {
    res.render("index");
});

module.exports = app;