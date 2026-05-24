const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.json());

// Test route (to check if server is working)
app.get("/", (req, res) => {
    res.send("Ultra3 webhook server is running");
});

// NOWPayments webhook route
app.post("/webhook", (req, res) => {
    console.log("Payment received:");
    console.log(req.body);

    // Later we will:
    // - verify payment
    // - give Discord bot access

    res.sendStatus(200);
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
