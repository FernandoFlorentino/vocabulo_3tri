const letras = document.querySelectorAll('.letra');
const tentativasContainer = document.getElementById('tentativas');
const contadorEl = document.getElementById('contador');
const mensagemEl = document.getElementById('mensagem');
const botaoReiniciar = document.getElementById('reiniciar');
const temaTexto = document.getElementById('temaTexto');

const maxTentativas = 5;
let tentativas = 0;
let jogoEncerrado = false;
let palavraCorreta = "";
let temaAtual = "";


const temas = {
  "Meio Ambiente": [
    "FLORA", "FAUNA", "CLIMA", "LAGOS", "GASES"
  ],
  "Saúde": [
    "CORPO", "OSSOS", "VIRUS", "DENTE", "FEBRE",
  ],
  "Problema Social": [
    "CRIME", "DROGA", "DEVER", "SAUDE", "FALTA"
  ],
  "Educação": [
    "LIVRO", "AULAS", "LETRA", "TEXTO", "PROVA"
  ]
};



function sortearTemaEPalavra() {
  const nomesTemas = Object.keys(temas);
  temaAtual = nomesTemas[Math.floor(Math.random() * nomesTemas.length)];
  const lista = temas[temaAtual];
  palavraCorreta = lista[Math.floor(Math.random() * lista.length)].toUpperCase();
  temaTexto.textContent = temaAtual.toUpperCase();
}



function criarLinhas() {
  tentativasContainer.innerHTML = "";
  for (let i = 0; i < maxTentativas; i++) {
    const linha = document.createElement('div');
    linha.classList.add('tentativa-linha');
    for (let j = 0; j < 5; j++) {
      const bloco = document.createElement('div');
      bloco.classList.add('bloco', 'vazio');
      linha.appendChild(bloco);
    }
    tentativasContainer.appendChild(linha);
  }
}

function iniciarJogo() {
  tentativas = 0;
  jogoEncerrado = false;
  mensagemEl.textContent = "";
  botaoReiniciar.style.display = "none";
  contadorEl.textContent = `Tentativa: 0 / ${maxTentativas}`;
  sortearTemaEPalavra();
  criarLinhas();
  letras.forEach(i => (i.value = ""));
  letras[0].focus();
}

letras.forEach((input, index) => {
  input.addEventListener('input', (e) => {
    e.target.value = e.target.value.toUpperCase().slice(0, 1);
    if (e.target.value && index < letras.length - 1) {
      letras[index + 1].focus();
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !input.value && index > 0) {
      letras[index - 1].focus();
    }
    if (e.key === 'Enter') {
      verificarPalavra();
    }
  });
});

function verificarPalavra() {
  if (jogoEncerrado) return;

  const tentativa = Array.from(letras).map(i => i.value).join('');
  const correta = palavraCorreta;

  if (tentativa.length < letras.length) {
    alert("Preencha todas as letras antes de confirmar!");
    return;
  }

  const linhaAtual = document.querySelectorAll('.tentativa-linha')[tentativas];
  const blocos = linhaAtual.querySelectorAll('.bloco');

  for (let i = 0; i < letras.length; i++) {
    blocos[i].classList.remove('vazio', 'correta', 'parcial', 'errada');
    blocos[i].textContent = letras[i].value;

    if (letras[i].value === correta[i]) {
      blocos[i].classList.add('correta');
    } else if (correta.includes(letras[i].value)) {
      blocos[i].classList.add('parcial');
    } else {
      blocos[i].classList.add('errada');
    }
  }

  tentativas++;
  contadorEl.textContent = `Tentativa: ${tentativas} / ${maxTentativas}`;

  if (tentativa === correta) {
    mensagemEl.textContent = "Parabéns! Você acertou a palavra!";
    encerrarJogo();
    return;
  }

  if (tentativas >= maxTentativas) {
    mensagemEl.textContent = `Fim de jogo! A palavra era "${palavraCorreta}".`;
    encerrarJogo();
    return;
  }

  letras.forEach(i => (i.value = ""));
  letras[0].focus();
}

function encerrarJogo() {
  jogoEncerrado = true;
  botaoReiniciar.style.display = "inline-block";
}

botaoReiniciar.addEventListener('click', iniciarJogo);

iniciarJogo();


