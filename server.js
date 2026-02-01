import express, { json } from "express";
import axios from "axios";
import client from "./client.js";

const app = express();
const PORT = 3000;
app.use(express.json());

app.get("/", async (req, res) => {
  const cache = await client.get("todos");
  if (cache) {
    console.log("Serving from cache");
    return res.json(JSON.parse(cache));
  }
  const { data } = await axios.get(
    "https://jsonplaceholder.typicode.com/todos/",
  );
  await client.set("todos", JSON.stringify(data));
  await client.expire("todos", 30);
  return res.json(data);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
