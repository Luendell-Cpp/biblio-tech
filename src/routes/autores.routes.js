// src/routes/autores.routes.js
const express = require("express");
const { autores } = require("../data/autores.data");

const router = express.Router();

// GET /autores?nacionalidade=... → lista com filtro opcional por nacionalidade
router.get("/", (req, res) => {
  const { nacionalidade } = req.query;
  let resultado = autores;
  if (nacionalidade) {
    const busca = String(nacionalidade).toLowerCase();
    resultado = autores.filter(a => a.nacionalidade.toLowerCase().includes(busca));
  }
  res.json({ total: resultado.length, autores: resultado });
});

// GET /autores/:id → retorna 1 autor ou 404
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const autor = autores.find(a => a.id === id);
  if (!autor) return res.status(404).json({ erro: "Autor não encontrado" });
  res.json(autor);
});

module.exports = router;
