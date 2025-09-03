const express = require("express");
const session = require("express-session");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
const axios = require("axios");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "visualizar"));
app.use(expressLayouts);
app.set("layout", "layouts/principal");

app.use("/publico", express.static(path.join(__dirname, "publico")));
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: "segredo-simples-da-atividade",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 }
}));

const usuarioFixo = { login: "aluno", senha: "123456" };

function exigirAutenticacao(req, res, next) {
  if (req.session && req.session.autenticado) return next();
  return res.redirect("/login?next=" + encodeURIComponent(req.originalUrl));
}

function formatBRL(n) {
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

const BACKEND_URL = "http://localhost:4000";


app.get("/", async (req, res) => {
  try {
    const resposta = await axios.get(`${BACKEND_URL}/cursos`);
    const cursos = resposta.data;

    res.render("inicio", {
      titulo: "Cursos Disponíveis",
      cursos,
      logado: !!(req.session && req.session.autenticado),
      formatBRL
    });
  } catch (err) {
    console.error("Erro ao buscar cursos:", err.message);
    res.status(500).send("Erro ao carregar cursos.");
  }
});

app.get("/login", (req, res) => {
  res.render("login", {
    titulo: "Entrar",
    erro: null,
    next: req.query.next || "/",
    logado: !!(req.session && req.session.autenticado)
  });
});

app.post("/login", (req, res) => {
  const { login, senha, next } = req.body;
  if (login === usuarioFixo.login && senha === usuarioFixo.senha) {
    req.session.autenticado = true;
    return res.redirect(next || "/");
  }
  return res.status(401).render("login", {
    titulo: "Entrar",
    erro: "Credenciais inválidas.",
    next: next || "/",
    logado: false
  });
});

app.post("/sair", (req, res) => {
  req.session.destroy(() => res.redirect("/"));
});

app.get("/curso/:id", exigirAutenticacao, async (req, res) => {
  try {
    const resposta = await axios.get(`${BACKEND_URL}/cursos/${req.params.id}`);
    const curso = resposta.data;

    if (!curso) return res.status(404).send("Curso não encontrado.");

    res.render("curso", {
      titulo: curso.titulo,
      curso,
      logado: true,
      formatBRL
    });
  } catch (err) {
    console.error("Erro ao buscar curso:", err.message);
    res.status(500).send("Erro ao carregar curso.");
  }
});

const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => {
  console.log(`Frontend rodando em http://localhost:${PORTA}`);
});
