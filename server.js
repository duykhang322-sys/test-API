const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API is running on Cloud");
});

app.get("/products", (req, res) => {
    res.json([
        {id:1, name:"Laptop", price:1000},
        {id:2, name:"Phone", price:500}
    ]);
});

app.post("/products", (req, res) => {
    const product = req.body;
    res.json({
        message:"Product created",
        data:product
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});