import mongoose from "mongoose";
import config from "../config";

import type { ConnectOptions } from "mongoose";

const clientOptions: ConnectOptions = {
  dbName: "dino-todo",
  appName: "Task Management",
  serverApi: {
    version: "1",
    strict: true,
    deprecationErrors: true,
  },
};

export const connectToDatabase = async (): Promise<void> => {
  if (!config.mongoURI) {
    throw new Error("Mongo URI is not defined in the config");
  }

  try {
    await mongoose.connect(config.mongoURI, clientOptions);

    console.log("✅ Databse connection successfully");
  } catch (err) {
    if (err instanceof Error) throw err;

    console.error("❌ Error connecting to database", err);
  }
};

export const disconnectFromDatabse = async (): Promise<void> => {
  try {
    await mongoose.disconnect();

    console.log("✅ Disconnected from database successfully");
  } catch (err) {
    if (err instanceof Error) throw err;

    console.error("❌ Error disconnecting from database", err);
  }
};
