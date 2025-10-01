import express, { Application } from "express";
import cors from "cors";
import rootRoutes from "./routes";

const app: Application = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Routes
(async () => {
  try {
    app.use("/api/v1", rootRoutes);
  } catch (err) {
    console.log("Failed to start server", err);
  }
})();

export default app;
