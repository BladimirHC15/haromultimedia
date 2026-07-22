import conx from "../database/db.js";
import { DataTypes } from "sequelize";
import { v4 as uuidv4 } from 'uuid';

const Reserva = conx.define('reservas', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    fechaEvento: { type: DataTypes.DATEONLY, allowNull: false },
    tipoEvento: { type: DataTypes.ENUM('XV', 'BODA'), allowNull: false },
    ubicacion: { type: DataTypes.STRING },
    colonia: { type: DataTypes.STRING },
    calle: { type: DataTypes.STRING },
    estado: {
        type: DataTypes.ENUM('PENDIENTE', 'CONFIRMADA', 'CANCELADA'),
        defaultValue: 'PENDIENTE'
    },
    anticipo: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    notas: { type: DataTypes.TEXT },
    folio: { type: DataTypes.STRING(8), unique: true, defaultValue: () => uuidv4().slice(0, 8) }
});

export default Reserva;