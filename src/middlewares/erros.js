// src/middlewares/erros.js
// Middleware de erros: o Express o reconhece por ter 4 parâmetros (err, req, res, next).
// Ele roda quando algo dá errado em qualquer rota, e deve ser registrado POR ÚLTIMO no app.js.
function erroHandler(err, req, res, next) {
  // Se a resposta já começou a ser enviada, deixamos o Express encerrar sozinho.
  if (res.headersSent) return next(err);

  // JSON malformado no corpo da requisição (ex.: faltou uma aspa ou vírgula) → 400 Bad Request
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ erro: "JSON malformado no corpo da requisição" });
  }

  // Qualquer outro erro inesperado → 500, sem expor detalhes internos ao cliente
  console.error("[biblio-tech] erro inesperado:", err);
  res.status(500).json({ erro: "Erro interno do servidor" });
}

module.exports = { erroHandler };
