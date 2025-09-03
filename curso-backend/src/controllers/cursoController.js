const Curso = require("../models/Curso");

exports.criarCurso = async (req, res) => {
  try {
    const curso = await Curso.create(req.body);
    res.status(201).json(curso);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.listarCursos = async (req, res) => {
  try {
    const cursos = await Curso.findAll();
    res.json(cursos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.buscarCurso = async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ error: "Curso não encontrado" });
    res.json(curso);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.atualizarCurso = async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ error: "Curso não encontrado" });
    await curso.update(req.body);
    res.json(curso);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deletarCurso = async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ error: "Curso não encontrado" });
    await curso.destroy();
    res.json({ message: "Curso removido com sucesso" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
