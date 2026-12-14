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
import tareaRouter from "./routes/tareas.routes.js";

const app = express();
const port = 3000;
app.use(express.json()); //middleware
app.use("/api/tarea", tareaRouter);

await dbConnect();

app.listen(port, () => {
  console.log(`Server online en puerto: ${port}`);
});
