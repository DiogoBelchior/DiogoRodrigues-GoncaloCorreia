# Top Metacritic

Os 15 jogos mais bem avaliados no Metacritic, com o género de cada um.

## Quem fez o quê

- Aluno 1: Feature A (acrescentar)
- Aluno 2: Feature B (explorar e apagar)

## Como correr

Terminal 1:

```bash
cd server
npm install
npm start
```

Terminal 2:

```bash
cd client
npm install
npm run dev
```

## API

Exemplo de um jogo:

```json
{ "id": 1, "name": "Celeste", "genre": "Plataformas", "metascore": 94, "year": 2018 }
```

Géneros possíveis: Ação-Aventura, Plataformas, Tiro (FPS), Desporto, Luta.

| Rota | Recebe | Responde |
|------|--------|----------|
| `GET /api/jogos` | nada | `200` com a lista de jogos |
| `POST /api/jogos` | `name`, `genre`, `metascore`, `year` | `201` com o jogo criado, ou `400` com `{ error }` |
| `DELETE /api/jogos/:id` | o `id` no URL | `204`, ou `404` com `{ error }` |

O `POST` dá `400` quando o nome está vazio, o género não existe ou um número é menor que 0.
O `id` novo é o maior `id` da lista + 1.

