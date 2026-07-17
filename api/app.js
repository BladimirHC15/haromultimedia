import express from "express";
import cors from "cors";
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
// //import db
import db from "./database/db.js";
import router from "./routes/routes.js";
import './models/Index.js';
//dotenv.config({ path: process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development' });
dotenv.config({
    path: `.env.${process.env.NODE_ENV}`
});

const app = express();
app.use(cookieParser());
app.use(cors({
    origin: process.env.ORIGIN, // o tu dominio
    credentials: true, // 🔑 permite el envío de cookies
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', router);

//iniciarCron();

// const initializeDatabase = async () => {
//   try {
//     // Sincroniza todos los modelos con la base de datos
//     await db.sync({ force: false }); // Usa `force: true` para eliminar y recrear tablas
//     console.log('Base de datos sincronizada correctamente.');
//   } catch (error) {
//     console.error('Error al sincronizar la base de datos:', error);
//   }
// };

// initializeDatabase();

const port = process.env.PORT;

try {
    await db.authenticate();
    console.log('Conexión exitosa a la DB');
    // await db.sync({ alter: true }); // Sincroniza modelos con la base de datos (crea tablas si no existen)
    // console.log('Modelos sincronizados con la DB');
} catch (error) {
    console.log(`El error de conexión es: ${error}`);
}

app.listen(port, () => {
    console.log(`Server UP running in http://localhost:${process.env.PORT}/`);
});