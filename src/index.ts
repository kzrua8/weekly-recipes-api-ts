import express from "express";

const app = express();

app.get("/", (_req, res) => {
  res.send("API is running 🚀");
});

app.listen(3000, () => {
  console.log("Server listening at http://localhost:3000");
});
