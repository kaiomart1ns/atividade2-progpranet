const express = require("express");
const router = express.Router();
const Curso = require("../models/Curso");

router.get("/", async (req, res) => {
  try {
    const cursos = await Curso.findAll();
    res.json(cursos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao listar cursos." });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ error: "Curso não encontrado." });
    res.json(curso);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar curso." });
  }
});

router.post("/", async (req, res) => {
  try {
    const curso = await Curso.create(req.body);
    res.status(201).json(curso);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao criar curso." });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ error: "Curso não encontrado." });
    await curso.update(req.body);
    res.json(curso);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao atualizar curso." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ error: "Curso não encontrado." });
    await curso.destroy();
    res.json({ message: "Curso deletado com sucesso." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao deletar curso." });
  }
});

module.exports = router;
