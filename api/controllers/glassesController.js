import glassesModel from "../models/glassesModel.js";
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs-extra';
import path, { dirname } from 'path';
import { fileURLToPath } from "url";
import multer from 'multer';
import mime from 'mime-types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Generar uuid
export const generarUUID = (req, res, next) => {
    const uuid = uuidv4().slice(0, 13);
    req.uuid = uuid;
    next();
};

export const getAllGlasses = async (req, res) => {
    try {
        const Glassess = await glassesModel.findAll();
        res.status(200).json(Glassess);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const getGlasses = async (req, res) => {
    try {
        const id = req.params.id;
        await glassesModel.findOne({ where: { id } }).then((Glassess) => {
            if(!Glassess){
                return res.status(404).json({ message: "El lente con ese ID no existe" });
            } else {
                res.status(200).json(Glassess);
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const storage = multer.diskStorage({
    destination: async (req, file, cb) => {
        const uuid = req.uuid;
        const uploadPath = path.join(__dirname, `../lentes/${uuid}`,);
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
        //console.log('ESTO ESSSSS:' + uploadPath)
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    },
});

export const uploadImage = multer({ storage });

export const createGlasses = async (req, res) => {
    const uuid = req.uuid;
    try {
        const imagen = req.file ? req.file.filename : null;

        await glassesModel.create({
            ...req.body,
            uuid,
            imagen, // almacenas el nombre del archivo
        });

        res.status(201).json({ message: 'Lente creado con éxito!' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const updateGlasses = async (req, res) => {
    try {
        await glassesModel.update(req.body, {
            where: { id: req.params.id }
        });
        res.status(200).json({ message: "!Lente actualizado con éxito!" });
    } catch (error) {
        res.json({ message: error.message });
    }
}

export const deleteGlasses = async (req, res) => {
    try {
        await glassesModel.destroy({
            where: { id: req.params.id }
        })
        res.status(200).json({ message: "!Lente eliminado con éxito!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

}

//Obtener la imagen del lente
export const getImageGlasses = async (req, res) => {
    const uuid = req.params.uuid;
    const fileName = req.params.fileName;
    const file = path.join(__dirname, '../lentes', uuid, fileName);
    const mimeType = mime.lookup(file);

    fs.readFile(file, (err, data) => {
        if (err) {
            return res.status(404).send('Archivo no encontrado');
        }
        res.setHeader('Content-Type', mimeType || 'application/octet-stream'); // Usa el tipo MIME o un valor predeterminado
        // Para imágenes, generalmente no necesitas la disposición de contenido como adjunto
        // Esto provocaría la descarga del archivo en lugar de visualizarse en el navegador
        // res.setHeader('Content-Disposition', `attachment; filename=${fileName}`); 
        res.send(data);
    });
};