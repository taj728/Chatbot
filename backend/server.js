import dotenv from "dotenv/config";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
const PORT = process.env.PORT || 3000;

function startServer() {
  try {
    app.listen(PORT, async () => {
      await connectDB();
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error starting server:", error.message);
  }
}

startServer();
