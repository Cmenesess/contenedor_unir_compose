
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "fintech_db",
});

function connectDB(retries = 10) {
  db.connect((err) => {
    if (err) {
      console.error("❌ Error conectando a MySQL:", err.message);
      if (retries > 0) {
        console.log(`🔁 Reintentando conexión... (${retries} restantes)`);
        setTimeout(() => connectDB(retries - 1), 3000);
      } else {
        console.error("🚫 No se pudo conectar a la base de datos. Saliendo...");
        process.exit(1);
      }
    } else {
      console.log("✅ Conectado a MySQL correctamente");
      startServer();
    }
  });
}

app.get("/api/health", (_req, res) => {
  db.ping((err) =>
    err
      ? res.status(500).json({ ok: false, db: "down", error: err.message })
      : res.json({ ok: true, api: "up", db: "up" })
  );
});

app.get("/api/clients", (_req, res) => {
  db.query("SELECT * FROM clients", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

function startServer() {
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`🚀 API ejecutándose en puerto ${port}`));
}

connectDB();
