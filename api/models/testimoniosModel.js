import conx from "../database/db.js";
import { DataTypes } from "sequelize";

const Testimonio = conx.define('testimonios', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    comentario: { type: DataTypes.TEXT },
    calificacion: { type: DataTypes.INTEGER, validate: { min: 1, max: 5 } },
    tipoEvento: { type: DataTypes.ENUM('XV', 'BODA') },
    activo: { type: DataTypes.BOOLEAN, defaultValue: true },
});

export default Testimonio;