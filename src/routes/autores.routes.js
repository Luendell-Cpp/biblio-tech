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

module.exports = router;
