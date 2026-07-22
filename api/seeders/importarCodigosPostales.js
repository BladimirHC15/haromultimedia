// seeders/importarCodigosPostales.js

import XLSX from 'xlsx';

import db from '../database/db.js';

// importar modelo para insertar datos
import { CodigosPostalesModel } from '../models/cpModel.js';

const importarCodigosPostales = async () => {

    try {

        // =========================
        // CONECTAR DB
        // =========================

        await db.authenticate();

        console.log('Base de datos conectada');

        // =========================
        // LEER EXCEL
        // =========================

        const workbook = XLSX.readFile('./seeders/codigos_postales.xls');

        // =========================
        // OBTENER HOJAS
        // =========================

        const hoja = 'Nayarit';

        const sheet = workbook.Sheets[hoja];

        if (!sheet) {
            throw new Error(`No existe la hoja "${hoja}" en el archivo.`);
        }

        console.log(`Procesando hoja: ${hoja}`);

        // =========================
        // CONVERTIR A JSON
        // =========================

        const data = XLSX.utils.sheet_to_json(sheet);

        console.log(`Registros encontrados: ${data.length}`);


        // =========================
        // FORMATEAR DATOS
        // =========================

        const registros = data.map(item => ({

            codigoPostal: item.d_codigo?.toString(),

            estado: item.d_estado,

            municipio: item.D_mnpio,

            ciudad: item.d_ciudad,

            colonia: item.d_asenta,

            zona: item.d_tipo_asenta

        }));

        // =========================
        // INSERTAR MASIVO
        // =========================

        const chunkSize = 1000;

        for (let i = 0; i < registros.length; i += chunkSize) {

            const chunk = registros.slice(i, i + chunkSize);

            await CodigosPostalesModel.bulkCreate(chunk, {
                validate: false,
                ignoreDuplicates: true
            });

            console.log(`Insertados ${i + chunk.length} registros`);
        }

        console.log('Importación completada correctamente');

        process.exit();

    } catch (error) {

        console.log('ERROR EN IMPORTACIÓN');

        console.log(error);
    }
};

importarCodigosPostales();