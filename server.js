const express = require("express");
const path = require("path");

const app = express();

app.use(express.static("public"));

app.get("/add", (req, res) => {

    let num1 = Number(req.query.num1);
    let num2 = Number(req.query.num2);

    let result = num1 + num2;

    res.json({
        result: result
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});