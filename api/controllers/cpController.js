import { CodigosPostalesModel } from '../models/cpModel.js';


export const getCodigoPostalByCP = async (req, res) => {
    try {
        const { cp } = req.params;
        const resultados = await CodigosPostalesModel.findAll({
            where: {
                codigoPostal: cp
            }
        });
        if (!resultados.length) {

            return res.status(404).json({
                ok: false,
                message: 'Código postal no encontrado'
            });
        }

        // tomar primer registro
        const primerRegistro = resultados[0];

        // colonias únicas
        const colonias = [
            ...new Set(
                resultados.map(item => item.colonia)
            )
        ];

        return res.json({
            ok: true,
            codigoPostal: cp,
            estado: primerRegistro.estado,
            municipio: primerRegistro.municipio,
            ciudad: primerRegistro.ciudad,
            colonias
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            message: 'Error al buscar código postal'
        });
    }
};