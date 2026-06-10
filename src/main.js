import { io } from "socket.io-client";

// Conecta ao servidor WebSocket usando o IP automático
const socket = io(`http://${window.location.hostname}:8080`);

// --- RASTREADORES DE CONEXÃO ---
socket.on("connect", () => {
  console.log("✅ Conectado ao servidor WebSocket com sucesso!");
});

socket.on("connect_error", (error) => {
  console.error("❌ ERRO GRAVE: Não conseguiu conectar no WebSocket.", error);
});

// Captura os elementos do HTML
const barraAcerto = document.getElementById("acerto-progress");
const barraErro = document.getElementById("erro-progress");

const botoes = [
  document.getElementById("botao-1"),
  document.getElementById("botao-2"),
  document.getElementById("botao-3")
];

const botaoCertoId = "botao-1";

botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    // Desativa os botões
    botoes.forEach(b => b.disabled = true);
    
    // Descobre qual foi o voto
    const tipoVoto = botao.id === botaoCertoId ? "acerto" : "erro";
    
    console.log(`📤 Disparando voto para o servidor: ${tipoVoto}`);
    socket.emit("vote", tipoVoto);
  });
});

// Fica escutando a resposta do servidor
socket.on("poll-update", (percentuais) => {
  console.log("📥 O Servidor devolveu os cálculos:", percentuais);
  
  // Atualiza o CSS das barras
  barraAcerto.style.width = `${percentuais.acertos}%`;
  barraErro.style.width = `${percentuais.erros}%`;
  
  // Atualiza o texto dentro das barras
  if(percentuais.total > 0) {
    barraAcerto.innerText = `${percentuais.acertos}%`;
    barraErro.innerText = `${percentuais.erros}%`;
  }
});