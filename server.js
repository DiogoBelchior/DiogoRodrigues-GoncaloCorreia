import express from "express";
import cors from "cors";
import fs from "fs";

const PORT = 3000;
const FICHEIRO = new URL("./jogos.json", import.meta.url);

const app = express();
app.use(cors());
app.use(express.json());

// Lido uma vez, ao arrancar. A partir daqui a lista vive em memória.
let jogos = JSON.parse(fs.readFileSync(FICHEIRO, "utf-8"));

// Grava a lista atual no jogos.json (usada pelo POST e pelo DELETE).
function save() {
  fs.writeFileSync(FICHEIRO, JSON.stringify(jogos, null, 2));
}

// GET /api/jogos -> 200 com todos os jogos
app.get("/api/jogos", (req, res) => {
  res.json(jogos);
});

// Feature A: POST /api/jogos
// Feature B: DELETE /api/jogos/:id

app.listen(PORT, () => {
  console.log(`Server a correr em http://localhost:${PORT}`);
});
