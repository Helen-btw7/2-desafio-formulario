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

function validarData(valor) {
  const partes = valor.split('/');
  if (partes.length !== 3) return false;

  const dia = Number(partes[0]);
  const mes = Number(partes[1]);
  const ano = Number(partes[2]);

  if (!dia || !mes || !ano || ano < 1900) return false;

  const dataDigitada = new Date(ano, mes - 1, dia);
  const dataExiste =
    dataDigitada.getFullYear() === ano &&
    dataDigitada.getMonth() === mes - 1 &&
    dataDigitada.getDate() === dia;

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  return dataExiste && dataDigitada <= hoje;
}

form.addEventListener('submit', function (evento) {
  evento.preventDefault();

  const valorTelefone = document.getElementById('telefone').value;
  const valorEmail = document.getElementById('email').value;
  const valorCpf = document.getElementById('cpf').value;
  const valorNascimento = document.getElementById('nascimento').value;

  if (!validarTelefone(valorTelefone)) {
    mostrarErro('telefone', 'erro-telefone', 'Insira um número de telefone válido');
  } else {
    limparErro('telefone', 'erro-telefone');
  }

  if (!validarEmail(valorEmail)) {
    mostrarErro('email', 'erro-email', 'Insira um e-mail válido');
  } else {
    limparErro('email', 'erro-email');
  }

  if (!validarCPF(valorCpf)) {
    mostrarErro('cpf', 'erro-cpf', 'Insira um CPF válido');
  } else {
    limparErro('cpf', 'erro-cpf');
  }

  if (!validarData(valorNascimento)) {
    mostrarErro('nascimento', 'erro-nascimento', 'Insira uma data de nascimento válida');
  } else {
    limparErro('nascimento', 'erro-nascimento');
  }
});