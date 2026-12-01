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

function validarCPF(valor) {
  const cpf = valor.replace(/\D/g, '');

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }
  let digito1 = (soma * 10) % 11;
  if (digito1 === 10 || digito1 === 11) digito1 = 0;
  if (digito1 !== Number(cpf[9])) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }
  let digito2 = (soma * 10) % 11;
  if (digito2 === 10 || digito2 === 11) digito2 = 0;
  if (digito2 !== Number(cpf[10])) return false;

  return true;
}