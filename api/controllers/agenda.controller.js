import Agenda from "../models/agendaModel.js";
import Cliente from "../models/clienteModel.js";
import Paquete from "../models/paquetesModel.js";
import Reserva from "../models/reservaModel.js";

export const getAgenda = async (req, res) => {
    try {
        const agenda = await Agenda.findAll({
            include: [
                {
                    model: Reserva,
                    include: [
                        {
                            model: Cliente
                        },
                        {
                            model: Paquete
                        }
                    ]
                }
            ]
        });
        res.json(agenda);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};