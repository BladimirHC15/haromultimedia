import db from "../database/db.js";
import { DataTypes } from "sequelize";

export const CodigosPostalesModel = db.define('codigos_postales', {
    codigoPostal: {
        type: DataTypes.STRING
    },
    estado: {
        type: DataTypes.STRING
    },
    ciudad: {
        type: DataTypes.STRING
    },
    colonia: {
        type: DataTypes.STRING
    },
    zona: {
        type: DataTypes.STRING
    }
});