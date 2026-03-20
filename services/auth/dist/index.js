"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const auth_routes_1 = __importDefault(require("./auth.routes"));
const app = (0, express_1.default)();
const PORT = 3001;
// middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// routes
app.use("/auth", auth_routes_1.default);
// test route
app.get("/", (req, res) => {
    res.send("Auth service running...");
});
// start server
app.listen(PORT, () => {
    console.log(`Auth service running on port ${PORT}`);
});
