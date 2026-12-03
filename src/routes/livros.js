const express = require('express');
const repo = require('../repositories/livrosRepository');
const { validarLivro, parseId } = require('../validators/livroValidator');

const router = express.Router();

// GET /livros — lista todos os livros
router.get('/', (req, res) => {
  const livros = repo.listar();
  res.status(200).json({ quantidade: livros.length, livros });
});

// POST /livros — cadastra um novo livro
router.post('/', (req, res) => {
  const { erros, dados } = validarLivro(req.body);
  if (erros.length) {
    return res.status(400).json({ erro: 'Dados inválidos.', detalhes: erros });
  }
  const livro = repo.criar(dados);
  res.status(201).json(livro);
});

// PUT /livros/:id — atualiza um livro existente
router.put('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ erro: 'O id deve ser um número inteiro positivo.' });
  }

  const { erros, dados } = validarLivro(req.body);
  if (erros.length) {
    return res.status(400).json({ erro: 'Dados inválidos.', detalhes: erros });
  }

  const livro = repo.atualizar(id, dados);
  if (!livro) {
    return res.status(404).json({ erro: `Livro com id ${id} não encontrado.` });
  }
  res.status(200).json(livro);
});

// DELETE /livros/:id — exclui um livro
router.delete('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ erro: 'O id deve ser um número inteiro positivo.' });
  }

  if (!repo.excluir(id)) {
    return res.status(404).json({ erro: `Livro com id ${id} não encontrado.` });
  }
  res.status(200).json({ mensagem: `Livro com id ${id} excluído com sucesso.` });
});

module.exports = router;
