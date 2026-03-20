const express = require("express");
const router = express.Router();

const messages: any[] = [];

router.get("/messages", (req: any, res: any) => {
  res.json(messages);
});

router.post("/messages", (req: any, res: any) => {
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
export {};