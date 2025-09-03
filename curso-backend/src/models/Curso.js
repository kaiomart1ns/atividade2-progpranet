const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Curso = sequelize.define("Curso", {
  titulo: { type: DataTypes.STRING, allowNull: false },
  inicio: { type: DataTypes.DATEONLY, allowNull: false },
  duracao: { type: DataTypes.STRING, allowNull: false },
  preco: { type: DataTypes.FLOAT, allowNull: false },
  nivel: { type: DataTypes.STRING, allowNull: false },
  instrutor: { type: DataTypes.STRING, allowNull: false },
  vagas: { type: DataTypes.INTEGER, allowNull: false },
  descricao: { type: DataTypes.TEXT, allowNull: false }
});

module.exports = Curso;
