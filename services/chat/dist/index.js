"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const cors = require("cors");
const chatRoutes = require("./chat.routes");
const app = express();
const PORT = 3002;
app.use(cors());
app.use(express.json());
app.use("/chat", chatRoutes);
app.get("/", (req, res) => {
    res.send("Chat service running...");
});
app.listen(PORT, () => {
    console.log(`Chat service running on port ${PORT}`);
});
