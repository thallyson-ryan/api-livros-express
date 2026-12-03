# Evidências dos testes

Executados com `curl` contra `http://localhost:3000`, partindo de um banco novo.

### Teste 1 — `GET /livros`

```json
{"quantidade":3,"livros":[{"id":1,"titulo":"Harry Potter e a Pedra Filosofal","autor":"J. K. Rowling","ano":1997,"genero":"Fantasia"},{"id":2,"titulo":"O Hobbit","autor":"J. R. R. Tolkien","ano":1937,"genero":"Fantasia"},{"id":3,"titulo":"Dom Casmurro","autor":"Machado de Assis","ano":1899,"genero":"Romance"}]}
// HTTP 200
```

### Teste 2 — `POST /livros`

```json
{"id":4,"titulo":"A Sociedade do Anel","autor":"J. R. R. Tolkien","ano":1954,"genero":"Fantasia"}
// HTTP 201
```

### Teste 3 — `GET /livros`

```json
{"quantidade":4,"livros":[{"id":1,"titulo":"Harry Potter e a Pedra Filosofal","autor":"J. K. Rowling","ano":1997,"genero":"Fantasia"},{"id":2,"titulo":"O Hobbit","autor":"J. R. R. Tolkien","ano":1937,"genero":"Fantasia"},{"id":3,"titulo":"Dom Casmurro","autor":"Machado de Assis","ano":1899,"genero":"Romance"},{"id":4,"titulo":"A Sociedade do Anel","autor":"J. R. R. Tolkien","ano":1954,"genero":"Fantasia"}]}
// HTTP 200
```

### Teste 4 — `PUT /livros/2`

```json
{"id":2,"titulo":"O Hobbit — Edição revisada","autor":"J. R. R. Tolkien","ano":1937,"genero":"Fantasia"}
// HTTP 200
```

### Teste 5 — `GET /livros`

```json
{"quantidade":4,"livros":[{"id":1,"titulo":"Harry Potter e a Pedra Filosofal","autor":"J. K. Rowling","ano":1997,"genero":"Fantasia"},{"id":2,"titulo":"O Hobbit — Edição revisada","autor":"J. R. R. Tolkien","ano":1937,"genero":"Fantasia"},{"id":3,"titulo":"Dom Casmurro","autor":"Machado de Assis","ano":1899,"genero":"Romance"},{"id":4,"titulo":"A Sociedade do Anel","autor":"J. R. R. Tolkien","ano":1954,"genero":"Fantasia"}]}
// HTTP 200
```

### Teste 6 — `DELETE /livros/3`

```json
{"mensagem":"Livro com id 3 excluído com sucesso."}
// HTTP 200
```

### Teste 7 — `GET /livros`

```json
{"quantidade":3,"livros":[{"id":1,"titulo":"Harry Potter e a Pedra Filosofal","autor":"J. K. Rowling","ano":1997,"genero":"Fantasia"},{"id":2,"titulo":"O Hobbit — Edição revisada","autor":"J. R. R. Tolkien","ano":1937,"genero":"Fantasia"},{"id":4,"titulo":"A Sociedade do Anel","autor":"J. R. R. Tolkien","ano":1954,"genero":"Fantasia"}]}
// HTTP 200
```

### Teste 8 — `PUT /livros/9999`

```json
{"erro":"Livro com id 9999 não encontrado."}
// HTTP 404
```

### Teste 9 — `DELETE /livros/9999`

```json
{"erro":"Livro com id 9999 não encontrado."}
// HTTP 404
```

### Teste 10 — `POST /livros`

```json
{"erro":"Dados inválidos.","detalhes":["O campo \"titulo\" é obrigatório.","O campo \"genero\" é obrigatório."]}
// HTTP 400
```

## Testes adicionais

### Teste 11 (JSON malformado) — `POST /livros`

```json
{"erro":"JSON inválido no corpo da requisição."}
// HTTP 400
```

### Teste 12 (id inválido) — `PUT /livros/abc`

```json
{"erro":"O id deve ser um número inteiro positivo."}
// HTTP 400
```

### Teste 13 (ano inválido) — `POST /livros`

```json
{"erro":"Dados inválidos.","detalhes":["O campo \"ano\" deve ser um número inteiro entre 0 e 2026."]}
// HTTP 400
```

### Teste 14 — reiniciar o servidor não duplica a carga inicial

Após parar e iniciar o servidor de novo, `GET /livros` continua com os mesmos registros (o livro excluído não volta e nada é duplicado):

```json
{"quantidade":3,"livros":[{"id":1,"titulo":"Harry Potter e a Pedra Filosofal","autor":"J. K. Rowling","ano":1997,"genero":"Fantasia"},{"id":2,"titulo":"O Hobbit — Edição revisada","autor":"J. R. R. Tolkien","ano":1937,"genero":"Fantasia"},{"id":4,"titulo":"A Sociedade do Anel","autor":"J. R. R. Tolkien","ano":1954,"genero":"Fantasia"}]}
// HTTP 200
```
