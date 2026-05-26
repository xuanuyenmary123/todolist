require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

const port = 5000;

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connected");
})
.catch((error) => {

    console.log(error);
});

const Task = require("./src/model/tasksModel");

app.get("/create", async (req, res) => {

    const newTask = await Task.create({
        title: "Learn Backend",
        content: "Study Express and MongoDB"
    });

    res.json(newTask);
});

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to first api"
    });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
