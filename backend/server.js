import express from "express";
import cors from "cors";
import ticketsRouter from "./routes/tickets.routes.js";
import { initDB } from "./db.js";

const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// Routes
app.use("/tickets", ticketsRouter);

app.get("/test", (req, res) => {
  res.json({ message: "Backend is reachable!" });
});

const PORT = 5050;

initDB().then(() => {
  app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
});
