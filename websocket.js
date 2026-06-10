import { createServer } from "http";
import { Server } from "socket.io";

const host = "0.0.0.0";
const port = 8080;

const httpServer = createServer((req, res) => {
  res.writeHead(200);
  res.end("VAI EMBORA");
});

const io = new Server(httpServer, {
  cors: {
    origin: "*",
  },
});

let votos = {
  acertos: 0,
  erros: 0,
};

function broadcastState() {
  const totalVotos = votos.acertos + votos.erros;
  const percentuais = {
    acertos: totalVotos > 0 ? Math.round((votos.acertos / totalVotos) * 100) : 0,
    erros: totalVotos > 0 ? Math.round((votos.erros / totalVotos) * 100) : 0,
    total: totalVotos,
  };
  io.emit("poll-update", percentuais);
}

io.on("connection", (socket) => {
  console.log("Novo cliente conectado à enquete!");
  broadcastState();

  socket.on("vote", (voteType) => {
    if (voteType === "acerto") votos.acertos++;
    if (voteType === "erro") votos.erros++;
    broadcastState();
  });

  socket.on("disconnect", () => {
    console.log("Cliente desconectado.");
  });
});

httpServer.listen(port, host, () => {
  console.log("O websocket tá on!!!! Cuidado novinha");
});
