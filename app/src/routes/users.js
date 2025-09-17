import express from "express";
import { User } from "../models/user.js";
const router = express.Router();

// Create
router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;
    const u = await User.create({ name, email });
    res.status(201).json(u);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Read by id
router.get("/:id", async (req, res) => {
  const u = await User.findByPk(req.params.id);
  if (!u) return res.status(404).json({ error: "Not found" });
  res.json(u);
});

// Update
router.put("/:id", async (req, res) => {
  const u = await User.findByPk(req.params.id);
  if (!u) return res.status(404).json({ error: "Not found" });
  const { name, email } = req.body;
  await u.update({ name, email });
  res.json(u);
});

// Delete
router.delete("/:id", async (req, res) => {
  const count = await User.destroy({ where: { id: req.params.id } });
  if (!count) return res.status(404).json({ error: "Not found" });
  res.status(204).send();
});

export default router;
