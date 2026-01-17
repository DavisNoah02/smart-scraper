import express from "express";
import cors from "cors";
import type { Request, Response } from "express";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT ?? 5000;

app.get("/health", (req: Request, res: Response) => {
  res.json({ service: "Smart Scrapper Server"});
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
