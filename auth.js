const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());
// const email=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

app.post('/auth', (req, res) => {

    const pw="123"+req.body.email+"123"
    res.send({"pw":pw});
});

app.listen(3000, () => {
    console.log("connected");
});