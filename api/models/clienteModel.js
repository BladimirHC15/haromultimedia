import conx from "../database/db.js";
import { DataTypes } from "sequelize";

const Cliente = conx.define('clientes', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  telefono: { type: DataTypes.STRING },
  email: { type: DataTypes.STRING }
});

export default Cliente;