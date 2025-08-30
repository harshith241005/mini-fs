const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// POST route
app.post("/register", (req, res) => {
    console.log("Student Registration Data:");
    console.log(req.body);

    res.send(`
      <h2>Registration Successful!</h2>
      <p>Thank you, ${req.body.name}. Your data has been received.</p>
      <a href="/">Go Back</a>
    `);
});

// Serve index.html (optional)
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
