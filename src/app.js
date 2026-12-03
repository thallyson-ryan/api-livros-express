const express = require('express');
const { inicializarBanco } = require('./database/database');
const livrosRouter = require('./routes/livros');
const { naoEncontrado, tratarErros } = require('./middlewares/errorHandler');

const PORT = process.env.PORT || 3000;

inicializarBanco();

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensagem: 'API Catálogo de Livros', rotas: ['GET /livros', 'POST /livros', 'PUT /livros/:id', 'DELETE /livros/:id'] });
});

app.use('/livros', livrosRouter);

app.use(naoEncontrado);
app.use(tratarErros);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
