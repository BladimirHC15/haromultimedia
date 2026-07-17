import Agenda from "../models/agendaModel.js";
import Reserva from "../models/reservaModel.js";


export const getAgenda = async (req, res) => {
    try {
        const agenda = await Agenda.findAll({

        });

        res.json(agenda);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};