import express from "express";
import dotenv from "dotenv";
import { sequelize } from "./db.js";
import users from "./routes/users.js";

dotenv.config();

const app = express();
app.use(express.json());
app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/users", users);

const port = process.env.PORT || 3000;

(async () => {
  await sequelize.authenticate();
  console.log("DB connected");
  app.listen(port, () => console.log(`Users service listening on :${port}`));
})();
