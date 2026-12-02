# Entidades do sistema

Este documento descreve as entidades do BiblioTech. Neste módulo, **Livros** e **Autores** estão implementadas como API REST com dados em memória (veja os endpoints no [README](../README.md)). Os detalhes poderão mudar nos próximos módulos da disciplina, quando os dados passarem para um banco de dados.

## Livros

Representa as obras do acervo da biblioteca.

| Campo | Tipo | Regras |
|---|---|---|
| `id` | número | gerado pelo servidor |
| `titulo` | texto | obrigatório, 1 a 200 caracteres |
| `isbn` | texto | obrigatório, exatamente 13 dígitos |
| `ano` | número inteiro | obrigatório, de 1450 até o ano que vem |
| `editora` | texto | obrigatório, 1 a 100 caracteres |
| `qtd_disponivel` | número inteiro | mínimo 0; se não for enviado na criação, vale 1 |
| `preco` | número | obrigatório, mínimo 0 |
| `sinopse` | texto | opcional, até 2000 caracteres |

## Autores

Representa as pessoas responsáveis pela criação das obras do acervo da biblioteca.

| Campo | Tipo | Regras |
|---|---|---|
| `id` | número | gerado pelo servidor |
| `nome` | texto | obrigatório, 1 a 150 caracteres |
| `nacionalidade` | texto | obrigatória, 1 a 60 caracteres |
| `data_nascimento` | texto | obrigatória, formato `AAAA-MM-DD`, data existente e não futura |
| `biografia` | texto | opcional, até 2000 caracteres |

**Relacionamento previsto:** um autor pode ter várias obras no acervo, e uma obra pode ter mais de um autor. Essa ligação ainda não está implementada.
