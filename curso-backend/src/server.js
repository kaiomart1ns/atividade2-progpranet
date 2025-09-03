const express = require("express");
const app = express();
const sequelize = require("./config/db");
const cursoRoutes = require("./routes/cursoRoutes");

app.use(express.json());
app.use("/cursos", cursoRoutes);

app.get("/", (req, res) => res.send("API Backend de Cursos funcionando!"));

const PORTA = 4000;
sequelize.sync({ alter: true })
  .then(() => console.log(`Banco sincronizado! Backend rodando em http://localhost:${PORTA}`))
  .catch(err => console.error("Erro ao sincronizar banco:", err));

app.listen(PORTA);
