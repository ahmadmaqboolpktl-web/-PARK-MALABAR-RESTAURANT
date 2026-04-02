import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import { MENU_CATEGORIES, MENU_ITEMS } from "./src/constants.ts";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const reservations: any[] = [];

  // API Routes
  app.get("/api/menu", (req, res) => {
    res.json({ categories: MENU_CATEGORIES, items: MENU_ITEMS });
  });

  app.post("/api/reserve", (req, res) => {
    const { name, email, date, time, guests } = req.body;
    if (!name || !email || !date || !time || !guests) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const reservation = { id: Date.now(), name, email, date, time, guests, status: 'confirmed' };
    reservations.push(reservation);
    console.log("New Reservation:", reservation);
    res.status(201).json({ message: "Reservation confirmed", reservation });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
