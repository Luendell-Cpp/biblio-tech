# Convenção de commits

Este projeto adota o padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/). Toda mensagem de commit começa com um **tipo**, seguido de dois-pontos e de uma descrição curta do que mudou:

```
tipo: descrição curta no imperativo
```

Com isso, o `git log` vira um histórico legível e ferramentas automáticas conseguem gerar versões e changelogs.

## Tipos utilizados

| Tipo | Quando usar | Exemplo |
|---|---|---|
| `feat:` | Nova funcionalidade | `feat: cria rota GET /livros` |
| `fix:` | Correção de bug | `fix: corrige validação de ISBN` |
| `docs:` | Apenas documentação | `docs: adiciona exemplo de curl no README` |
| `style:` | Formatação, sem mudar a lógica | `style: ajusta indentação` |
| `refactor:` | Reorganização de código, sem nova funcionalidade | `refactor: extrai validação para módulo` |
| `test:` | Adição ou correção de testes | `test: adiciona testes para POST /autores` |
| `chore:` | Tarefas de manutenção (dependências, configuração) | `chore: atualiza dependências` |

## Regras

1. Mensagem no imperativo: `adiciona`, e não `adicionado`.
2. Primeira letra minúscula depois dos dois-pontos.
3. Sem ponto final.
4. No máximo 72 caracteres na primeira linha.
5. Um commit por mudança lógica: não misture assuntos diferentes no mesmo commit.

## Exemplos

Mensagens corretas:

- `docs: adiciona guia de convenção de commits`
- `chore: adiciona .gitignore para projetos Node.js`

Mensagens que **não** seguem o padrão:

- `Atualizei o README.` (sem tipo, no passado e com ponto final)
- `docs: Adiciona licença.` (maiúscula depois dos dois-pontos e ponto final)
- `fix: bug` (descrição vaga demais)

## Fluxo de trabalho

1. Crie uma branch a partir da `main`, com nome no formato `feature/descricao-curta`.
2. Faça commits pequenos e com mensagens no padrão acima.
3. Abra um Pull Request para a `main` com título também em Conventional Commits.
4. Revise as próprias alterações antes de fazer o merge e apague a branch depois.
