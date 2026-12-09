// server.mjs
// import { createServer } from "node:http";

// const server = createServer((req, res) => {

//   res.writeHead(200, { "Content-Type": "text/plain" });
//   res.end("Hola backends!\n");
// });

// server.listen(3000, "127.0.0.1", () => {
//   console.log("Escuchando en 127.0.0.1:3000");
// });

import express from "express";
import { dbConnect } from "./config/db.js";
import Tarea from "./models/tarea.js";

const app = express();
const port = 3000;
app.use(express.json()); //middleware

app.get("/", (req, res) => {
  //request (lo que envia el cliente), response (lo que responde el servidor)
  res.send("Hola Bienvenidos al Backend!");
});

app.post("/api/tarea", (req, res) => {
  //request (lo que envia el cliente), response (lo que responde el servidor)
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      ok: false,
      message: "Alguno de los datos obligatorios está faltando",
    });
  }

  res.json({
    ok: true,
  });
});

app.put("/:id", (req, res) => {
  //request (lo que envia el cliente), response (lo que responde el servidor)
  res.send("PUT method");
});

app.delete("/:id", (req, res) => {
  //request (lo que envia el cliente), response (lo que responde el servidor)
  res.send("DELETE method");
});

await dbConnect();

app.listen(port, () => {
  console.log(`Server online en puerto: ${port}`);
});
