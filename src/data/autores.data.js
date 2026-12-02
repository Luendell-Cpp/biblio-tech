// src/data/autores.data.js
// fakerPT_BR gera nomes e textos com cara de Brasil (a "faker" normal é em inglês).
const { fakerPT_BR: faker } = require("@faker-js/faker");

faker.seed(43); // determinístico: toda vez os mesmos autores

// As nacionalidades se repetem em ciclo, então o filtro por nacionalidade
// sempre encontra algo (ex.: "Brasileira" aparece nos ids 1 e 7).
const NACIONALIDADES = ["Brasileira", "Portuguesa", "Argentina", "Inglesa", "Francesa", "Americana"];

function gerarAutor(id) {
  return {
    id,
    nome: `${faker.person.firstName()} ${faker.person.lastName()}`,
    nacionalidade: NACIONALIDADES[(id - 1) % NACIONALIDADES.length],
    data_nascimento: faker.date
      .birthdate({ min: 1900, max: 1995, mode: "year" })
      .toISOString()
      .slice(0, 10),
    biografia: faker.lorem.sentences(2),
  };
}

// "Banco" em memória: um array JavaScript com 10 autores.
// Ele vive na memória do Node: ao reiniciar o servidor, volta ao estado inicial.
const autores = Array.from({ length: 10 }, (_, i) => gerarAutor(i + 1));

// Próximo ID livre (os ids nunca são reaproveitados, mesmo após DELETE)
let nextId = autores.length + 1;
function proximoId() { return nextId++; }

module.exports = { autores, proximoId };
