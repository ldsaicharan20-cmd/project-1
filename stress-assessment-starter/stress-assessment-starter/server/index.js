import express from "express";
import cors from "cors";
import { assessment, publicAssessment } from "./assessment.js";
import { scoreAssessment } from "./scoring.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/assessment", (_req, res) => res.json(publicAssessment()));

app.post("/api/score", (req, res) => {
  try {
    const { responses } = req.body ?? {};
    if (!responses || typeof responses !== "object") {
      return res.status(400).json({ error: "Please submit assessment responses." });
    }
    res.json(scoreAssessment(responses));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Assessment API running at http://localhost:${port}`));
