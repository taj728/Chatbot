import dotenv from "dotenv/config";
// import app from "./src/app.js";
import connectDB from "./src/config/db.js";
const PORT = process.env.PORT || 3000;
import redisClient from "./src/config/redis.js";
// import dns from "node:dns";
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

async function startServer() {
  try {
    // 1. Connect MongoDB
    await connectDB();

    // 2. Connect Redis
    await redisClient.connect();
    console.log("Redis connected:", await redisClient.ping());

    // 3. Import app AFTER Redis connects
    const { default: app } = await import("./src/app.js");

    // 4. Start Express
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
}

startServer();
