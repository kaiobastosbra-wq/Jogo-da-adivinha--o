let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let maxTentativas = 10;
let tentativasRestantes = maxTentativas;

// Exibe tentativas iniciais
document.getElementById("tentativas").textContent =
  `Tentativas restantes: ${tentativasRestantes}`;

function chutar() {
  let palpite = Number(document.getElementById("palpite").value);
  let mensagem = document.getElementById("mensagem");

  // Validação
  if (palpite < 1 || palpite > 100 || isNaN(palpite)) {
    mensagem.textContent = "Digite um número válido entre 1 e 100.";
    return;
  }

  // Decrementa tentativas
  tentativasRestantes--;

  // Comparação
  if (palpite === numeroSecreto) {
    mensagem.textContent = "🎉 Você acertou!";
    desativarJogo();
    return;
  } else if (palpite < numeroSecreto) {
    mensagem.textContent = "O número secreto é maior.";
  } else {
    mensagem.textContent = "O número secreto é menor.";
  }

  // Atualiza tentativas
  document.getElementById("tentativas").textContent =
    `Tentativas restantes: ${tentativasRestantes}`;

  // Verifica derrota
  if (tentativasRestantes === 0) {
    mensagem.textContent =
      `💀 Você perdeu! O número secreto era ${numeroSecreto}.`;
    desativarJogo();
  }
}

function desativarJogo() {
  document.getElementById("palpite").disabled = true;
}
