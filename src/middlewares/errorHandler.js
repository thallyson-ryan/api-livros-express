// Rota não encontrada
function naoEncontrado(req, res) {
  res.status(404).json({ erro: `Rota ${req.method} ${req.originalUrl} não encontrada.` });
}

// Tratador central de erros: registra o detalhe no servidor e devolve ao
// cliente apenas uma mensagem genérica (sem stack trace nem SQL).
// eslint-disable-next-line no-unused-vars
function tratarErros(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'JSON inválido no corpo da requisição.' });
  }

  console.error(`[erro] ${req.method} ${req.originalUrl}:`, err);
  res.status(500).json({ erro: 'Erro interno do servidor. Tente novamente mais tarde.' });
}

module.exports = { naoEncontrado, tratarErros };
