import { DataTypes } from "sequelize";
import conx from "../database/db.js";


const Agenda = conx.define('agendas', {
  fecha: { type: DataTypes.DATEONLY, unique: true },
  estado: { type: DataTypes.ENUM('RESERVADO', 'BLOQUEADO'), defaultValue: 'RESERVADO' },
  motivo: { type: DataTypes.STRING },
  notas: { type: DataTypes.TEXT },
});

export default Agenda;