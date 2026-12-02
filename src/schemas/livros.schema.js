// src/schemas/livros.schema.js
const { z } = require("zod");

// Campos do livro. Repare que "qtd_disponivel" NÃO tem valor padrão aqui:
// o PATCH usa este schema com .partial(), e um valor padrão faria o PATCH
// "resetar" a quantidade para 1 sempre que ela não fosse enviada
// (isso acontece nas versões novas do Zod).
const LivroBase = z.object({
  titulo: z.string().min(1, "Título é obrigatório").max(200),
  isbn: z.string().regex(/^\d{13}$/, "ISBN deve ter 13 dígitos"),
  ano: z.number().int().min(1450).max(new Date().getFullYear() + 1),
  editora: z.string().min(1).max(100),
  qtd_disponivel: z.number().int().min(0),
  preco: z.number().min(0),
  sinopse: z.string().max(2000).optional(),
});

// POST — tudo obrigatório, exceto sinopse; se qtd_disponivel não vier, vale 1
const LivroCreateSchema = LivroBase.extend({
  qtd_disponivel: z.number().int().min(0).default(1),
});

// PUT — substitui o recurso inteiro (mesmas regras do POST)
const LivroReplaceSchema = LivroCreateSchema;

// PATCH — tudo opcional (atualiza parcialmente); sem valores padrão
const LivroPatchSchema = LivroBase.partial();

module.exports = { LivroCreateSchema, LivroReplaceSchema, LivroPatchSchema };
