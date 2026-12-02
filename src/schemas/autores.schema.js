// src/schemas/autores.schema.js
const { z } = require("zod");

// Data no formato AAAA-MM-DD, que exista no calendário e que não seja no futuro.
const dataNascimento = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Data deve estar no formato AAAA-MM-DD")
  .refine((v) => {
    // Converte para Date e volta para texto: se não der o mesmo valor, o dia não existe
    // (ex.: 2023-02-31 viraria 2023-03-03; 2023-13-01 nem vira data).
    const d = new Date(`${v}T00:00:00Z`);
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
  }, "Data inválida (esse dia não existe no calendário)")
  .refine(
    (v) => v <= new Date().toISOString().slice(0, 10),
    "Data de nascimento não pode estar no futuro"
  );

const AutorBase = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório").max(150),
  nacionalidade: z.string().trim().min(1, "Nacionalidade é obrigatória").max(60),
  data_nascimento: dataNascimento,
  biografia: z.string().max(2000).optional(),
});

// POST — tudo obrigatório, exceto biografia
const AutorCreateSchema = AutorBase;

// PUT — tudo obrigatório (substitui o recurso inteiro)
const AutorReplaceSchema = AutorBase;

// PATCH — tudo opcional (atualiza parcialmente)
const AutorPatchSchema = AutorBase.partial();

module.exports = { AutorCreateSchema, AutorReplaceSchema, AutorPatchSchema };
