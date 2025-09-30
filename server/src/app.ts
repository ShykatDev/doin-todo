import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";

// Load env variables
dotenv.config();

const app: Application = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (_req, res) => {
  res.send("API is running 🚀");
});

export default app;
