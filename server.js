import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/dbConn.js";
import mongoose from "mongoose";
import cors from "cors";
import corsOptions from "./config/corsOptions.js";
import cookieParser from "cookie-parser";
import root_router from "./routes/root.js";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import auth_router from "./routes/authRoutes.js";
import users_router from "./routes/userRoutes.js";
import verifyJWT from "./views/middleware/verifyJWT.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

connectDB();
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());

app.use("/", express.static(path.join(__dirname, "public")));

app.use("/", root_router);
app.use("/api/auth", auth_router);
app.use("/api/users", users_router);

app.use((req, res) => {
  res.status(404);
  if (req.accepts("html")) {
    res.sendFile(path.join(__dirname, "views", "page404.html"));
  } else if (req.accepts("json")) {
    res.json({ message: "404 Not Found" });
  } else {
    res.type("text").send("404 Not Found");
  }
});

mongoose.connection.once("open", () => {
  console.log("Connected to DB");
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

mongoose.connection.on("error", (err) => {
  console.log(err.message);
});
