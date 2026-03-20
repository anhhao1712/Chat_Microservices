import express from "express";
import cors from "cors";
import authRoutes from "./auth.routes";

const app = express();
const PORT = 3001;

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/auth", authRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Auth service running...");
});

// start server
app.listen(PORT, () => {
  console.log(`Auth service running on port ${PORT}`);
});