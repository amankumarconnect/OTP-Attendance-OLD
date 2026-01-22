import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import "dotenv/config";
import userRoutes from "./routes/userRoutes.js";
import logger from "./middleware/logger.js";
import passport from "passport";
import passportMiddleware from "./middleware/passport.js";
import { jwtMiddleware } from "./middleware/jwt.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(passport.initialize());
app.use(logger);
// app.use(passportMiddleware);
// app.use(jwtMiddleware);

// Connect to the database
connectDB();

app.get("/", (req, res) => {
  res.send("API is running...");
});

// use routes for faculty and student
app.use("/user", userRoutes);

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
