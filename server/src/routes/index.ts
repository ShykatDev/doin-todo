import { Router } from "express";

const router = Router();

router.get("/", (_, res) => {
  res.status(200).json({
    title: "Task Management App",
    message: "API is Live",
    status: "ok",
    timeStamp: new Date().toISOString(),
  });
});

export default router;
