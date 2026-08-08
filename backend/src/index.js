import express from "express";
import cors from "cors";
import { Mongo } from "./database/mongo.js";
import "dotenv/config";

async function main() {
  const hostname = "localhost";
  const PORT = 3000;

  const app = express();

  const mongoConnection = await Mongo.connect({
    mongoConnectionString: process.env.MONGO_CS,
    mongoDbName: process.env.MONGO_DB_NAME,
  });

  console.log(mongoConnection);

  app.use(express.json());
  app.use(cors());

  app.get("/", (req, res) => {
    res.send({
      success: true,
      statusCode: 200,
      body: "Welcome to tche-burger-app",
    });
  });

  app.listen(PORT, () => {
    console.log(`Server running at http://${hostname}:${PORT}`);
  });
}

main();
