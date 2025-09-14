import express from "express";
import cors from "cors";
import { WebSocketServer } from "ws";
import { v4 as uuid } from "uuid";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ===== Mock Data (bisa ganti DB nyata nanti) =====
const users = new Map();
const demoUserId = uuid();
users.set(demoUserId, { id: demoUserId, email: "demo@user.com", balance: 5000 });

const assets = [
  { symbol: "EURUSD", name: "EUR/USD" },
  { symbol: "BTCUSD", name: "Bitcoin" },
  { symbol: "ETHUSD", name: "Ethereum" },
  { symbol: "XAUUSD", name: "Gold" }
];

const orders = [];
const positions = [];

// ===== REST API =====
app.get("/api/health", (_, res) => res.json({ ok: true }));

app.post("/api/auth/login", (req, res) => {
  const { email } = req.body || {};
  const user = [...users.values()].find(u => u.email === email) || users.get(demoUserId);
  res.json({ token: user.id, user });
});

app.get("/api/assets", (_, res) => res.json(assets));

app.get("/api/wallet", (req, res) => {
  const userId = req.header("x-token") || demoUserId;
  const user = users.get(userId);
  if (!user) return res.status(401).json({ error: "invalid token" });
  res.json({ balance: user.balance });
});

app.post("/api/orders", (req, res) => {
  const userId = req.header("x-token") || demoUserId;
  const user = users.get(userId);
  if (!user) return res.status(401).json({ error: "invalid token" });

  const { symbol, side, amount, price } = req.body;
  if (!symbol || !side || !amount || !price) return res.status(400).json({ error: "missing fields" });

  const id = uuid();
  const time = Date.now();

  orders.push({ id, userId, symbol, side, amount: Number(amount), price: Number(price), time });
  positions.push({ id, userId, symbol, side, amount: Number(amount), entry: Number(price), time });

  // Sederhana: potong balance sebesar "amount" (anggap sebagai margin/kredit)
  user.balance -= Number(amount);

  res.json({ id });
});

app.get("/api/orders", (req, res) => {
  const userId = req.header("x-token") || demoUserId;
  res.json(orders.filter(o => o.userId === userId).slice(-50));
});

// ===== Price Feed via WebSocket =====
const wss = new WebSocketServer({ noServer: true });
const server = app.listen(PORT, () => console.log("Backend running http://localhost:" + PORT));

server.on("upgrade", (req, socket, head) => {
  if (req.url === "/ws") {
    wss.handleUpgrade(req, socket, head, ws => wss.emit("connection", ws, req));
  } else socket.destroy();
});

// State harga per simbol
const state = Object.fromEntries(assets.map(a => [a.symbol, { price: 100 + Math.random() * 50 }]));

function stepPrice(p) {
  const change = (Math.random() - 0.5) * 0.6; // random walk
  let next = p + change;
  if (next <= 1) next = 1;
  return Number(next.toFixed(4));
}

function broadcastTick() {
  for (const s of Object.keys(state)) state[s].price = stepPrice(state[s].price);

  const payload = {
    type: "ticks",
    t: Date.now(),
    ticks: Object.fromEntries(Object.entries(state).map(([s, o]) => [s, o.price]))
  };

  for (const client of wss.clients) {
    if (client.readyState === 1) client.send(JSON.stringify(payload));
  }
}
setInterval(broadcastTick, 1000);

app.get("/api/prices", (req, res) => {
  res.json({
    t: Date.now(),
    ticks: Object.fromEntries(Object.entries(state).map(([s, o]) => [s, o.price]))
  });
});
