const CAMPOS_TEXTO = ['titulo', 'autor', 'genero'];

/**
 * Valida o corpo de um livro. Retorna { erros, dados }:
 * - erros: lista de mensagens (vazia quando válido)
 * - dados: campos normalizados (textos sem espaços nas pontas)
 */
function validarLivro(corpo) {
  const erros = [];

  if (!corpo || typeof corpo !== 'object' || Array.isArray(corpo)) {
    return { erros: ['O corpo da requisição deve ser um objeto JSON.'], dados: null };
  }

  const dados = {};

  for (const campo of CAMPOS_TEXTO) {
    const valor = corpo[campo];
    if (valor === undefined || valor === null) {
      erros.push(`O campo "${campo}" é obrigatório.`);
    } else if (typeof valor !== 'string' || valor.trim() === '') {
      erros.push(`O campo "${campo}" deve ser um texto não vazio.`);
    } else {
      dados[campo] = valor.trim();
    }
  }

  const anoAtual = new Date().getFullYear();
  if (corpo.ano === undefined || corpo.ano === null) {
    erros.push('O campo "ano" é obrigatório.');
  } else if (!Number.isInteger(corpo.ano) || corpo.ano < 0 || corpo.ano > anoAtual) {
    erros.push(`O campo "ano" deve ser um número inteiro entre 0 e ${anoAtual}.`);
  } else {
    dados.ano = corpo.ano;
  }

  return { erros, dados };
}

/** Converte o :id da URL em inteiro positivo, ou null se inválido. */
function parseId(valor) {
  if (!/^\d+$/.test(valor)) return null;
  const id = Number(valor);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

module.exports = { validarLivro, parseId };
