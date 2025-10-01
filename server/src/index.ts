import app from "./app";
import config from "./config";
import { connectToDatabase, disconnectFromDatabse } from "./lib/mongoose";

(async () => {
  try {
    await connectToDatabase();

    app.listen(config.port, () => {
      console.log(`✅ Server running on http://localhost:${config.port}`);
    });
  } catch (err) {
    console.log("❌ Failed to start the server", err);
  }
})();

const handleServerShutdown = async () => {
  try {
    await disconnectFromDatabse();
    console.log("⭕ Server Shutdown!");
    process.exit(0);
  } catch (err) {
    console.log("❌ Error during server shutdown", err);
  }
};

process.on("SIGTERM", handleServerShutdown); // to terminate the process
process.on("SIGINT", handleServerShutdown); // ctrl+c for server stop
