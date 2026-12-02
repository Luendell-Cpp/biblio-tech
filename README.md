# BiblioTech API

> API REST do BiblioTech UNIAVAN — sistema de gestão de biblioteca universitária

## Descrição

O **BiblioTech** é um projeto acadêmico desenvolvido na disciplina de Programação Web I do curso de Bacharelado em Sistemas de Informação da UNIAVAN. Esta versão (Módulo 2) é uma **API REST** feita com Node.js e Express que responde a requisições HTTP e devolve JSON, com dados armazenados **em memória** (arrays JavaScript).

## Objetivo

Praticar rotas, verbos HTTP, validação de entrada e testes de API, sem a complexidade de um banco de dados. No próximo módulo os arrays serão trocados por PostgreSQL.

## Tecnologias utilizadas

- **Node.js** (versão 18.11 ou superior) e **npm**
- **Express** — rotas e middlewares HTTP
- **Zod** — validação dos dados de entrada
- **cors** — libera o acesso por frontends em outro domínio
- **morgan** — log de cada requisição no terminal
- **dotenv** — leitura de variáveis de ambiente do arquivo `.env`
- **@faker-js/faker** — geração de dados fictícios
- **Postman** — testes da API
- **Git e GitHub** — versionamento, com Conventional Commits

## Como instalar

```bash
git clone https://github.com/Luendell-Cpp/biblio-tech.git
cd biblio-tech
npm install
cp .env.example .env
```

## Como executar

```bash
npm run dev     # desenvolvimento: reinicia sozinho ao salvar um arquivo
npm start       # execução normal
```

O servidor sobe em **http://localhost:3000** (ou na porta definida em `PORT`). Abrindo essa URL no navegador, a rota raiz mostra o nome e a versão da API.

### Variáveis de ambiente

| Variável | Valor de exemplo | Para que serve |
|---|---|---|
| `PORT` | `3000` | Porta em que o servidor escuta |
| `NODE_ENV` | `development` | Ambiente de execução |

O arquivo `.env.example` é o modelo (vai para o Git). O `.env` é o seu, local, e **não** é versionado.

## Estrutura do projeto

```
biblio-tech/
├── docs/
│   ├── convencao-de-commits.md
│   └── entidades.md
├── src/
│   ├── app.js                  # servidor Express
│   ├── routes/                 # rotas de cada recurso
│   │   ├── livros.routes.js
│   │   └── autores.routes.js
│   ├── schemas/                # validação com Zod
│   │   ├── livros.schema.js
│   │   └── autores.schema.js
│   ├── data/                   # dados em memória (faker)
│   │   ├── livros.data.js
│   │   └── autores.data.js
│   └── middlewares/
│       └── erros.js            # tratamento de erros
├── .env.example
├── .gitignore
├── LICENSE
├── package.json
└── README.md
```

## Entidades disponíveis

- **Livros** — o acervo (20 livros de exemplo). Campos: `id`, `titulo`, `isbn`, `ano`, `editora`, `qtd_disponivel`, `preco`, `sinopse`.
- **Autores** — quem escreveu os livros (10 autores de exemplo). Campos: `id`, `nome`, `nacionalidade`, `data_nascimento`, `biografia`.

As regras de cada campo estão em [docs/entidades.md](docs/entidades.md).

## Endpoints

### Geral

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Informações da API |

### Livros

| Método | Rota | Descrição | Sucesso |
|---|---|---|---|
| GET | `/livros` | Lista livros (filtro opcional `?titulo=`) | 200 |
| GET | `/livros/:id` | Busca um livro | 200 |
| POST | `/livros` | Cria um livro | 201 |
| PUT | `/livros/:id` | Substitui todos os dados do livro | 200 |
| PATCH | `/livros/:id` | Atualiza só os campos enviados | 200 |
| DELETE | `/livros/:id` | Exclui o livro | 204 |

### Autores

| Método | Rota | Descrição | Sucesso |
|---|---|---|---|
| GET | `/autores` | Lista autores (filtro opcional `?nacionalidade=`) | 200 |
| GET | `/autores/:id` | Busca um autor | 200 |
| POST | `/autores` | Cria um autor | 201 |
| PUT | `/autores/:id` | Substitui todos os dados do autor | 200 |
| PATCH | `/autores/:id` | Atualiza só os campos enviados | 200 |
| DELETE | `/autores/:id` | Exclui o autor | 204 |

## Métodos HTTP

- **GET** lê dados e não altera nada.
- **POST** cria um recurso novo; o servidor define o `id`.
- **PUT** substitui o recurso inteiro: todos os campos obrigatórios precisam ser enviados.
- **PATCH** atualiza parcialmente: só os campos enviados mudam.
- **DELETE** remove o recurso.

## Status HTTP das respostas

| Status | Significado | Quando acontece |
|---|---|---|
| 200 OK | Deu certo | GET, PUT e PATCH bem-sucedidos |
| 201 Created | Criado | POST bem-sucedido |
| 204 No Content | Deu certo, sem corpo | DELETE bem-sucedido |
| 400 Bad Request | Pedido malformado | JSON inválido no corpo |
| 404 Not Found | Não encontrado | Id inexistente ou rota inexistente |
| 422 Unprocessable Entity | Dados inválidos | O corpo não passou na validação do Zod |
| 500 Internal Server Error | Erro no servidor | Falha inesperada |

Respostas de erro têm o formato `{ "erro": "mensagem" }`. No 422 há também `detalhes`, com a lista de problemas encontrados em cada campo.

## Exemplos de requisição

Os exemplos usam `curl` (no Windows, use o Git Bash).

### Autores

```bash
# Listar todos / filtrar por nacionalidade
curl http://localhost:3000/autores
curl "http://localhost:3000/autores?nacionalidade=brasileira"

# Buscar um autor
curl http://localhost:3000/autores/1

# Criar (resposta 201 com o autor e o novo id)
curl -X POST http://localhost:3000/autores \
  -H "Content-Type: application/json" \
  -d '{"nome":"Machado de Assis","nacionalidade":"Brasileira","data_nascimento":"1839-06-21","biografia":"Escritor brasileiro."}'

# Substituir (todos os campos obrigatórios)
curl -X PUT http://localhost:3000/autores/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"Clarice Lispector","nacionalidade":"Brasileira","data_nascimento":"1920-12-10"}'

# Atualizar parcialmente
curl -X PATCH http://localhost:3000/autores/1 \
  -H "Content-Type: application/json" \
  -d '{"biografia":"Nova biografia."}'

# Excluir (resposta 204, sem corpo)
curl -X DELETE http://localhost:3000/autores/1
```

Exemplo de erro de validação (POST sem nome e com data inválida):

```bash
curl -X POST http://localhost:3000/autores \
  -H "Content-Type: application/json" \
  -d '{"nacionalidade":"Brasileira","data_nascimento":"31/12/1900"}'
# → 422 {"erro":"Dados inválidos","detalhes":[ ... ]}
```

### Livros

```bash
curl http://localhost:3000/livros
curl "http://localhost:3000/livros?titulo=code"

curl -X POST http://localhost:3000/livros \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Clean Code","isbn":"9780132350884","ano":2008,"editora":"Prentice Hall","qtd_disponivel":3,"preco":120.5}'

curl -X PATCH http://localhost:3000/livros/1 \
  -H "Content-Type: application/json" \
  -d '{"preco":99.9}'

curl -X DELETE http://localhost:3000/livros/1
```

## Como testar a API

1. Suba o servidor com `npm run dev`.
2. No **Postman**, crie o Environment `BiblioTech - Local` com a variável `baseUrl` = `http://localhost:3000` e selecione-o.
3. Crie ou importe uma Collection com as requisições acima, usando `{{baseUrl}}` no começo de cada URL (ex.: `{{baseUrl}}/autores`).
4. Para enviar corpo (POST, PUT e PATCH), use **Body → raw → JSON**.
5. Confira em cada resposta o status esperado (tabela de status acima).

## Dados em memória

Os dados vivem em arrays na memória do Node. Ao reiniciar o servidor, tudo volta ao estado inicial (20 livros e 10 autores gerados com o faker, sempre os mesmos). Isso muda no Módulo 3, com PostgreSQL.

## Convenção de commits

Este projeto usa Conventional Commits. O guia completo está em [docs/convencao-de-commits.md](docs/convencao-de-commits.md).

## Licença

Distribuído sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais informações.

## Autor

- **Nome:** Luendell
- **Curso:** Bacharelado em Sistemas de Informação — UNIAVAN
- **GitHub:** [@Luendell-Carlos](https://github.com/Luendell-Carlos)
- **E-mail:** Carlosluendell@g[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[c[C[C[C[C[C[C[C[C[C[C[Ccarlosluendell@gmail.com
