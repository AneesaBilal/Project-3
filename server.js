const express = require("express");
const logger = require("./middleware/logger");

const app = express();

// Use Logger Middleware
app.use(logger);

app.get("/", (req, res) => {
    res.send("Welcome to the Home Page");
});

app.get("/about", (req, res) => {
    res.send("About Page");
});

app.get("/contact", (req, res) => {
    res.send("Contact Page");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});