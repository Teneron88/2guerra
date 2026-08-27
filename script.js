// Banco de dados com as 12 curiosidades históricas
const listaCuriosidades = [
  // Lote 1 (Iniciais)
  { titulo: "O Brasil na Guerra", texto: "O Brasil enviou mais de 25 mil soldados (a FEB) para lutar na Itália. O símbolo era uma cobra fumando cachimbo!" },
  { titulo: "O Papel das Mulheres", texto: "Milhões de mulheres assumiram fábricas de armas, pilotaram aviões de transporte e atuaram como espiãs." },
  { titulo: "Tecnologia Avançada", texto: "A guerra acelerou criações como os computadores (para quebrar códigos), o radar e a produção de penicilina." },
  
  // Lote 2 (Liberado após 3 acertos)
  { titulo: "A Máquina Enigma", texto: "Os alemães usavam a máquina Enigma para codificar mensagens. Alan Turing liderou a equipe britânica que quebrou o código." },
  { titulo: "Projeto Manhattan", texto: "Foi o projeto ultrassecreto dos EUA focado em desenvolver as primeiras bombas atômicas (usadas em Hiroshima e Nagasaki)." },
  { titulo: "A Batalha de Stalingrado", texto: "Foi a batalha mais sangrenta da história (mais de 2 milhões de baixas) e marcou a virada decisiva contra o exército nazista." },

  // Lote 3 (Liberado após 6 acertos)
  { titulo: "O Dia D", texto: "Em 6 de junho de 1944, a maior operação anfíbia da história desembarcou mais de 150 mil soldados na Normandia." },
  { titulo: "Inovação nos Alimentos", texto: "Alimentos desidratados e enlatados se popularizaram para abastecer os soldados nas trincheiras." },
  { titulo: "O Papel dos Rádios", texto: "O rádio foi a principal ferramenta de propaganda política e de comunicação de emergência para as populações civis." },

  // Lote 4 (Liberado após 9 acertos)
  { titulo: "Animais na Guerra", texto: "Cães, pombos-correio e até o urso 'Wojtek' (adotado por soldados poloneses) ajudaram nas tarefas de transporte e comunicação." },
  { titulo: "Tratado de Paz", texto: "Após a guerra, foi criada a ONU (Organização das Nações Unidas) para evitar novos conflitos globais desse porte." },
  { titulo: "Divisão do Mundo", texto: "O fim do conflito deu início à Guerra Fria, dividindo o planeta entre o bloco Capitalista (EUA) e Socialista (URSS)." }
];

let cartasReveladasUnicas = new Set();
let limiteExibicao = 3;

// Inicializa a pagina carregando as primeiras 3 cartas
document.addEventListener("DOMContentLoaded", () => {
  renderizarCartas();
});

function renderizarCartas() {
  const container = document.getElementById("curiosidades-container");
  container.innerHTML = "";

  for (let i = 0; i < limiteExibicao; i++) {
    const item = listaCuriosidades[i];
    const estaVirada = cartasReveladasUnicas.has(i) ? "virado" : "";

    const cardHTML = `
      <div class="fact-card ${estaVirada}" onclick="virarCarta(this, ${i})">
        <div class="card-inner">
          <div class="card-front">
            <h3>${item.titulo}</h3>
          </div>
          <div class="card-back">
            <p>${item.texto}</p>
          </div>
        </div>
      </div>
    `;
    container.innerHTML += cardHTML;
  }

  document.getElementById("contador-flips").textContent = `Cartas viradas: ${cartasReveladasUnicas.size} de 12`;
}

function virarCarta(elemento, index) {
  if (!elemento.classList.contains("virado")) {
    elemento.classList.add("virado");
    cartasReveladasUnicas.add(index);

    // Regra: A cada 3 cartas unicas viradas, libera +3 ate o limite de 12
    if (cartasReveladasUnicas.size % 3 === 0 && limiteExibicao < 12) {
      limiteExibicao += 3;
      setTimeout(() => {
        renderizarCartas();
      }, 500);
    } else {
      document.getElementById("contador-flips").textContent = `Cartas viradas: ${cartasReveladasUnicas.size} de 12`;
    }
  }
}

// Funcao para verificar o Quiz
function verificarResposta(ano) {
  const elementoResultado = document.getElementById('resultado-quiz');

  if (ano === 1945) {
    elementoResultado.textContent = ' Correto! A guerra terminou em 1945 com a rendição da Alemanha e do Japão.';
    elementoResultado.style.color = '#4ade80';
  } else {
    elementoResultado.textContent = ' Incorreto. Tente novamente! Dica: foi no meio da década de 40.';
    elementoResultado.style.color = '#f87171';
  }
}