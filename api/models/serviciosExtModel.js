import conx from "../database/db.js";
import { DataTypes} from "sequelize";

const ServicioExtra = conx.define('servicio_extras', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  descripcion: { type: DataTypes.TEXT },
  precio: { type: DataTypes.DECIMAL(10,2), allowNull: false }
});

export default ServicioExtra;