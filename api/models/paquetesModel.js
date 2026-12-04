import conx from "../database/db.js";
import { DataTypes } from "sequelize";

const Paquete = conx.define('paquetes', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    tipo: { type: DataTypes.ENUM('XV', 'BODA', 'SESIÓN'), allowNull: false },
    descripcion: { type: DataTypes.TEXT('long'), allowNull: false },
    precio: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    duracionHoras: { type: DataTypes.INTEGER }, // cobertura
    incluyeVideo: { type: DataTypes.BOOLEAN, defaultValue: false },
    incluyeFotos: { type: DataTypes.BOOLEAN, defaultValue: true },
    activo: { type: DataTypes.BOOLEAN, defaultValue: true }
});


export default Paquete;