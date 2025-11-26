// CARREGAR RESULTADO DO QUIZ DO LOCALSTORAGE

const resultadoQuiz = JSON.parse(
  localStorage.getItem("resultadoQuizStarWars")
) || {
  acertos: 0,
  erros: 0,
};

var idUsuario = sessionStorage.ID_USUARIO;

fetch(`/quiz/listar/${idUsuario}`).then(function (res) {
  if (res.ok) {
    res.json().then(function (response) {
      console.log(`Dados recebidos: ${JSON.stringify(response)}`);
      montaGrafico(response);
      atualizarKPIs(response[0]);

    });
  } else {
    console.log("Erro ao carregar gráfico.");
  }
});

let graficoQuiz = null; // para destruir o gráfico anterior

function montaGrafico(dadosDoGrafico) {
  console.log("Dados recebidos no gráfico:", dadosDoGrafico);

  // Verifica se veio resultado
  if (!dadosDoGrafico || dadosDoGrafico.length === 0) {
    console.warn("Nenhum dado recebido para plotar o gráfico.");
    return;
  }

  const registro = dadosDoGrafico[0];

  // Pegando valores
  const erros = Number(registro.questaoErrada) || 0;
  const acertos = Number(registro.questaoCerta) || 0;

  console.log("Erros:", erros);
  console.log("Acertos:", acertos);

  //  ATUALIZAR AS KPIs  
  atualizarKPIs(registro);

  //  GRÁFICO  
  const ctx = document.getElementById("graficoQuiz").getContext("2d");

  if (graficoQuiz != null) {
    graficoQuiz.destroy();
  }

  graficoQuiz = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Erros", "Acertos"],
      datasets: [
        {
          label: "Questões",
          data: [erros, acertos],
          backgroundColor: [
            "rgba(255, 50, 50, 0.6)",
            "rgba(50, 255, 100, 0.6)",
          ],
          borderColor: [
            "rgba(255, 50, 50, 1)",
            "rgba(50, 255, 100, 1)",
          ],
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          min: 0,
          max: 10,       // ajuste aqui seu limite
          ticks: {
            stepSize: 1, // níveis (0,1,2,3...)
            color: "#000",
            font: { size: 14 },
          },
          grid: { color: "rgba(0,0,0,0.15)" },
        },
        x: {
          ticks: { color: "#000" },
          grid: { display: false },
        },
      },
      plugins: {
        legend: {
          labels: { color: "#000" },
        },
      },
    },
  });
}

// ---------------------------
// FUNÇÃO PARA ATUALIZAR KPIs
// ---------------------------
function atualizarKPIs(registro) {
  const acertos = Number(registro.questaoCerta) || 0;
  const erros = Number(registro.questaoErrada) || 0;

  const pontuacao = acertos * 10;
  const tentativas = registro.idTentativa;

  document.getElementById("kpi_pontuacao").innerText = pontuacao;
  document.getElementById("kpi_acertos").innerText = acertos;
  document.getElementById("kpi_erros").innerText = erros;
  document.getElementById("kpi_tentativas").innerText = tentativas;
}