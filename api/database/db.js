import { Sequelize } from "sequelize";
import dotenv from "dotenv";

// Cargar el archivo .env correspondiente según NODE_ENV
dotenv.config({ path: process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development' });

// Crear la conexión usando las variables de entorno
const conx = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT
    }
);

export default conx;