# API Livros Express

API REST de um **catálogo de livros** feita com Node.js, Express.js e SQLite. Ela permite consultar, cadastrar, atualizar e excluir livros, e todos os dados ficam gravados no banco SQLite.

## Tecnologias

- [Node.js](https://nodejs.org/) (versão 18 ou mais recente)
- [Express.js](https://expressjs.com/) 5
- [SQLite](https://www.sqlite.org/) com o pacote [better-sqlite3](https://github.com/WiseLibs/better-sqlite3)
- [nodemon](https://nodemon.io/), usado apenas em desenvolvimento

## Pré-requisitos

- Node.js 18 ou mais recente e npm instalados
- Git, para clonar o repositório

## Instalação

```bash
git clone https://github.com/thallyson-ryan/api-livros-express.git
cd api-livros-express
npm install
```

> O arquivo `.npmrc` contém `ignore-scripts=true`. O `better-sqlite3` já traz os binários prontos para Windows, Linux e macOS, então isso evita que o npm tente recompilá-lo (o que exigiria Python e ferramentas de compilação C++ instaladas).

## Execução

```bash
npm start      # modo normal
npm run dev    # modo desenvolvimento, reinicia ao salvar arquivos
```

A API sobe em `http://localhost:3000`. Para usar outra porta, defina a variável `PORT`.

Na primeira execução, a própria aplicação cria o arquivo `data/livros.db`, cria a tabela `livros` e insere os três livros iniciais. Não é preciso configurar nada manualmente. A carga inicial é registrada no banco e roda **uma única vez**, então reiniciar o servidor não duplica os registros. Para voltar ao estado inicial, apague a pasta `data/`.

## Estrutura do projeto

```
api-livros-express/
├── docs/
│   └── testes.md                  # evidências dos testes
├── src/
│   ├── app.js                     # configura o Express e inicia o servidor
│   ├── database/
│   │   └── database.js            # conexão, criação da tabela e carga inicial
│   ├── middlewares/
│   │   └── errorHandler.js        # 404 de rota e tratamento central de erros
│   ├── repositories/
│   │   └── livrosRepository.js    # consultas SQL da tabela livros
│   ├── routes/
│   │   └── livros.js              # rotas /livros
│   └── validators/
│       └── livroValidator.js      # validação do corpo e do id
├── .gitignore
├── package.json
└── README.md
```

## Modelo de dados

| Campo    | Tipo                                  | Obrigatório       |
| -------- | ------------------------------------- | ----------------- |
| `id`     | inteiro, chave primária, autoincremento | gerado pelo banco |
| `titulo` | texto                                 | sim               |
| `autor`  | texto                                 | sim               |
| `ano`    | inteiro (de 0 até o ano atual)        | sim               |
| `genero` | texto                                 | sim               |

## Rotas

| Método | Rota          | Descrição                     | Sucesso | Erros            |
| ------ | ------------- | ----------------------------- | ------- | ---------------- |
| GET    | `/livros`     | Lista os livros e a quantidade | 200     | 500              |
| POST   | `/livros`     | Cadastra um livro             | 201     | 400, 500         |
| PUT    | `/livros/:id` | Atualiza um livro             | 200     | 400, 404, 500    |
| DELETE | `/livros/:id` | Exclui um livro               | 200     | 400, 404, 500    |

Erros sempre voltam em JSON, com uma mensagem clara e sem detalhes internos (stack trace, SQL etc.). Esses detalhes ficam apenas no log do servidor.

### GET /livros

Resposta `200 OK`:

```json
{
  "quantidade": 3,
  "livros": [
    { "id": 1, "titulo": "Harry Potter e a Pedra Filosofal", "autor": "J. K. Rowling", "ano": 1997, "genero": "Fantasia" },
    { "id": 2, "titulo": "O Hobbit", "autor": "J. R. R. Tolkien", "ano": 1937, "genero": "Fantasia" },
    { "id": 3, "titulo": "Dom Casmurro", "autor": "Machado de Assis", "ano": 1899, "genero": "Romance" }
  ]
}
```

### POST /livros

Requisição:

```json
{ "titulo": "A Sociedade do Anel", "autor": "J. R. R. Tolkien", "ano": 1954, "genero": "Fantasia" }
```

Resposta `201 Created`:

```json
{ "id": 4, "titulo": "A Sociedade do Anel", "autor": "J. R. R. Tolkien", "ano": 1954, "genero": "Fantasia" }
```

Com campo obrigatório ausente, a resposta é `400 Bad Request`:

```json
{ "erro": "Dados inválidos.", "detalhes": ["O campo \"titulo\" é obrigatório.", "O campo \"genero\" é obrigatório."] }
```

### PUT /livros/:id

`PUT /livros/2` com:

```json
{ "titulo": "O Hobbit — Edição revisada", "autor": "J. R. R. Tolkien", "ano": 1937, "genero": "Fantasia" }
```

Resposta `200 OK`:

```json
{ "id": 2, "titulo": "O Hobbit — Edição revisada", "autor": "J. R. R. Tolkien", "ano": 1937, "genero": "Fantasia" }
```

Se o id não existir, a resposta é `404 Not Found`:

```json
{ "erro": "Livro com id 9999 não encontrado." }
```

### DELETE /livros/:id

`DELETE /livros/3` → `200 OK`:

```json
{ "mensagem": "Livro com id 3 excluído com sucesso." }
```

Se o id não existir, a resposta é `404 Not Found`.

## Testes

Os 10 testes obrigatórios (e alguns extras) foram executados contra a API rodando localmente. As requisições e respostas completas estão em [docs/testes.md](docs/testes.md).

| # | Requisição                               | Resultado esperado                   | Status obtido |
| - | ---------------------------------------- | ------------------------------------ | ------------- |
| 1 | `GET /livros`                            | três livros iniciais e a quantidade  | 200 ✅        |
| 2 | `POST /livros`                           | livro incluído                       | 201 ✅        |
| 3 | `GET /livros`                            | novo livro aparece                   | 200 ✅        |
| 4 | `PUT /livros/2`                          | registro atualizado retornado        | 200 ✅        |
| 5 | `GET /livros`                            | dados atualizados aparecem           | 200 ✅        |
| 6 | `DELETE /livros/3`                       | exclusão confirmada                  | 200 ✅        |
| 7 | `GET /livros`                            | livro excluído não aparece           | 200 ✅        |
| 8 | `PUT /livros/9999`                       | id inexistente                       | 404 ✅        |
| 9 | `DELETE /livros/9999`                    | id inexistente                       | 404 ✅        |
| 10 | `POST /livros` sem campo obrigatório    | mensagem compreensível               | 400 ✅        |

Para repetir os testes, use Thunder Client, Postman, Insomnia ou `curl`, por exemplo:

```bash
curl http://localhost:3000/livros
curl -X POST http://localhost:3000/livros -H "Content-Type: application/json" -d "{\"titulo\":\"A Sociedade do Anel\",\"autor\":\"J. R. R. Tolkien\",\"ano\":1954,\"genero\":\"Fantasia\"}"
curl -X DELETE http://localhost:3000/livros/3
```
