import dotenv from "dotenv";

// Load env variables
dotenv.config();

const config = {
  port: process.env.PORT || 8000,
  mongoURI: process.env.MONGO_URI,
};

export default Object.freeze(config);
