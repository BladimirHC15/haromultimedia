import Testimonio from '../models/testimoniosModel.js';

export const getTestimonios = async (req, res) => {
    try {

        const testimonios = await Testimonio.findAll({
            where: {
                activo: true
            },
            order: [['id', 'DESC']]
        });

        res.json(testimonios);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

export const getTestimonioById = async (req, res) => {
    try {

        const { id } = req.params;

        const testimonio = await Testimonio.findByPk(id);

        if (!testimonio) {
            return res.status(404).json({
                message: 'Testimonio no encontrado'
            });
        }

        res.json(testimonio);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

export const createTestimonio = async (req, res) => {
    try {

        const testimonio = await Testimonio.create(req.body);

        res.status(201).json({
            message: 'Testimonio creado',
            testimonio
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

export const updateTestimonio = async (req, res) => {
    try {

        const { id } = req.params;

        const testimonio = await Testimonio.findByPk(id);

        if (!testimonio) {
            return res.status(404).json({
                message: 'No encontrado'
            });
        }

        await testimonio.update(req.body);

        res.json({
            message: 'Testimonio actualizado',
            testimonio
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

export const deleteTestimonio = async (req, res) => {
    try {

        const { id } = req.params;

        const testimonio = await Testimonio.findByPk(id);

        if (!testimonio) {
            return res.status(404).json({
                message: 'No encontrado'
            });
        }

        //  Soft delete
        await testimonio.update({
            activo: false
        });

        res.json({
            message: 'Testimonio eliminado'
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};