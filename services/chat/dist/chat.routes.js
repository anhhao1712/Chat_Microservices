"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const router = express.Router();
const messages = [];
router.get("/messages", (req, res) => {
    res.json(messages);
});
router.post("/messages", (req, res) => {
    const { username, content } = req.body;
    if (!username || !content) {
        return res.status(400).json({ message: "Missing data" });
    }
    messages.push({
        username,
        content,
        timestamp: new Date()
    });
    res.json({ message: "Message sent" });
});
module.exports = router;
