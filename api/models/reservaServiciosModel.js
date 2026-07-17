import conx from "../database/db.js";
import { DataTypes } from "sequelize";

const ReservaServicio = conx.define('reserva_servicios', {
    reservaId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    servicioExtraId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    cantidad: { type: DataTypes.INTEGER, defaultValue: 1 }
});

export default ReservaServicio;