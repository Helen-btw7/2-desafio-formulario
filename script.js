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