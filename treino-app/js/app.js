let faseAtual = 1;
let diaAtual = 1;
let treinos = [];

// ELEMENTOS
const selectFase = document.getElementById('selectFase');
const selectDia = document.getElementById('selectDia');
const listaExercicios = document.getElementById('listaExercicios');
const totalExercicios = document.getElementById('totalExercicios');
//const tempoEstimado = document.getElementById('tempoEstimado');
const treinoHeader = document.getElementById('treinoHeader');
const treinoTitulo = document.getElementById('treinoTitulo');
const treinoSubtitulo = document.getElementById('treinoSubtitulo');
const resumoTreino = document.getElementById('resumoTreino');
const resumoExercicios = document.getElementById('resumoExercicios');
const resumoSeries = document.getElementById('resumoSeries');
// const resumoTempo = document.getElementById('resumoTempo');

// CARREGAR JSON
fetch('dados/treinos.json')
  .then(res => res.json())
  .then(data => {
    treinos = data;
    renderizarExercicios();
  });

function filtrarTreino(fase, dia) {
  return treinos.find(t => t.fase === fase && t.dia === dia);
}

function calcularSeries(exercicios) {
  return exercicios.reduce((t, e) => t + parseInt(e.repeticoes), 0);
}

function calcularTempo(exercicios) {
  return exercicios.length * 3;
}

function renderizarExercicios() {
  const treino = filtrarTreino(faseAtual, diaAtual);

  if (!treino) {
    listaExercicios.innerHTML = `
      <div class="vazio">
        <div class="vazio-icone">📋</div>
        <div class="vazio-texto">Nenhum treino cadastrado</div>
      </div>`;
    return;
  }

  treinoHeader.style.display = 'block';
  treinoTitulo.textContent = treino.nome;
  treinoSubtitulo.textContent = `${treino.exercicios.length} exercícios`;

  totalExercicios.textContent = `${treino.exercicios.length} exercícios`;
  //tempoEstimado.textContent = `~${calcularTempo(treino.exercicios)} min`;

  resumoTreino.style.display = 'block';
  resumoExercicios.textContent = treino.exercicios.length;
  resumoSeries.textContent = calcularSeries(treino.exercicios);
  resumoTempo.textContent = calcularTempo(treino.exercicios);

  listaExercicios.innerHTML = treino.exercicios.map((ex, i) => `
    <div class="exercicio-card">
      <div class="exercicio-imagem-container">
        <div class="exercicio-numero">${i + 1}</div>
        ${ex.urlImagem ? `<img src="${ex.urlImagem}">` : `<div class="placeholder-icon">🏋️</div>`}
      </div>
      <div class="exercicio-info">
        <div class="exercicio-nome">${ex.nome}</div>
        <div class="exercicio-series">📊 ${ex.repeticoes}</div>
        ${ex.observacoes ? `<div class="exercicio-obs">💡 ${ex.observacoes}</div>` : ''}
      </div>
    </div>
  `).join('');
}

selectFase.addEventListener('change', e => {
  faseAtual = parseInt(e.target.value);
  renderizarExercicios();
});

selectDia.addEventListener('change', e => {
  diaAtual = parseInt(e.target.value);
  renderizarExercicios();
});
