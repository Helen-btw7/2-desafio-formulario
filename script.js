const form = document.getElementById('form');

function mostrarErro(idInput, idSpan, mensagem) {
  const input = document.getElementById(idInput);
  const span = document.getElementById(idSpan);

  input.classList.add('invalido');
  span.textContent = mensagem;
}

function limparErro(idInput, idSpan) {
  const input = document.getElementById(idInput);
  const span = document.getElementById(idSpan);

  input.classList.remove('invalido');
  span.textContent = '';
}

function validarTelefone(valor) {
  const temLetras = /[a-zA-Z]/.test(valor);
  const apenasNumeros = valor.replace(/\D/g, '');

  return !temLetras && (apenasNumeros.length === 10 || apenasNumeros.length === 11);
}

function validarEmail(valor) {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regexEmail.test(valor.trim());
}