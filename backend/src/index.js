import express from "express";
import cors from "cors";

async function main() {
  const hostname = "localhost";
  const PORT = 3000;

  const app = express();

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
