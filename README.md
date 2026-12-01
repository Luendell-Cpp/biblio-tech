# BiblioTech

> Sistema de gestão de biblioteca universitária — Programação Web I UNIAVAN

## Descrição

O **BiblioTech** é um projeto acadêmico de um sistema de gestão de biblioteca universitária, desenvolvido na disciplina de Programação Web I do curso de Bacharelado em Sistemas de Informação da UNIAVAN.

## Objetivo

Servir como projeto-base da disciplina: ao longo do semestre, evoluir de um repositório versionado com Git e GitHub (Módulo 1) até um sistema completo, com API, banco de dados e frontend, que também compõe o portfólio público do autor.

## Status do projeto

Em desenvolvimento. O **Módulo 1** entrega a estrutura inicial do repositório e a documentação; ainda não há funcionalidades implementadas.

## Tecnologias utilizadas

Neste módulo:

- **Git** — controle de versão
- **GitHub** — hospedagem do repositório e Pull Requests
- **Markdown** — documentação
- **Conventional Commits** — padrão das mensagens de commit
- **Licença MIT**

Previstas para os próximos módulos (ainda não implementadas): Node.js, banco de dados e frontend.

## Estrutura do projeto

```
biblio-tech/
├── docs/
│   ├── convencao-de-commits.md
│   └── entidades.md
├── .gitignore
├── LICENSE
└── README.md
```

| Item | Descrição |
|---|---|
| `docs/` | Documentação do projeto |
| `.gitignore` | Arquivos e pastas que o Git deve ignorar (padrão Node.js) |
| `LICENSE` | Licença MIT |
| `README.md` | Este arquivo |

Pastas como `src/` e `tests/` serão adicionadas nos próximos módulos, quando houver código.

## Como utilizar

Nesta fase o projeto não possui código executável nem dependências, portanto **não há instalação** a fazer. Para obter e explorar o repositório:

```bash
git clone https://github.com/Luendell-Carlos/biblio-tech.git
cd biblio-tech
```

Em seguida, leia a documentação na pasta `docs/`. Nos próximos módulos esta seção será atualizada com os passos de instalação e execução da API, do banco de dados e do frontend.

### Fluxo de contribuição

1. Crie uma branch a partir da `main`: `git checkout -b feature/nome-da-mudanca`
2. Faça commits seguindo a [convenção de commits](docs/convencao-de-commits.md).
3. Envie a branch (`git push -u origin feature/nome-da-mudanca`) e abra um Pull Request para a `main`.
4. Revise as próprias alterações, faça o merge e apague a branch.

## Convenção de commits

Este projeto usa Conventional Commits. O guia completo está em [docs/convencao-de-commits.md](docs/convencao-de-commits.md).

## Entidades do sistema

Entidades previstas para as próximas etapas (ainda sem implementação):

- **Autores** — pessoas responsáveis pelas obras do acervo. Detalhes em [docs/entidades.md](docs/entidades.md).

## Licença

Distribuído sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais informações.

## Autor

- **Nome:** Luendell
- **Curso:** Bacharelado em Sistemas de Informação — UNIAVAN
- **GitHub:** [@Luendell-Carlos](https://github.com/Luendell-Carlos)
- **E-mail:** Carlosluendell@g[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[c[C[C[C[C[C[C[C[C[C[C[Ccarlosluendell@gmail.com
