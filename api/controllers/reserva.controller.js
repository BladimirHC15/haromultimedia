
import Reserva from "../models/reservaModel.js";
import Cliente from "../models/clienteModel.js";
import Paquete from "../models/paquetesModel.js";
import ServicioExtra from "../models/serviciosExtModel.js";
import ReservaServicio from "../models/reservaServiciosModel.js";
import Agenda from "../models/agendaModel.js";
import { Op } from "sequelize";

const MAX_EVENTOS_DIA = 3;

const hayDisponibilidad = async (fechaEvento) => {
    const eventosDelDia = await Agenda.count({
        where: {
            fecha: fechaEvento,
            estado: 'RESERVADO'
        }
    });

    return eventosDelDia < MAX_EVENTOS_DIA;
};

export const verificarFecha = async (req, res) => {
    try {
        const { fechaEvento } = req.body;

        const disponible = await hayDisponibilidad(fechaEvento);

        if (!disponible) {
            return res.status(400).json({
                disponible: false,
                message: 'Ya no hay disponibilidad para esa fecha.'
            });
        }

        res.status(200).json({
            disponible: true,
            message: 'Fecha disponible.'
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

export const createReserva = async (req, res) => {
    const t = await Reserva.sequelize.transaction();

    try {
        const {
            cliente,
            paqueteId,
            servicios,
            fechaEvento,
            tipoEvento,
            ubicacion,
            colonia,
            calle,
            notas,
            total
        } = req.body;

        const disponible = await hayDisponibilidad(fechaEvento);

        if (!disponible) {
            await t.rollback();

            return res.status(400).json({
                message: 'La fecha seleccionada ya no tiene disponibilidad.'
            });
        }

        // Crear cliente
        const nuevoCliente = await Cliente.create(cliente, { transaction: t });

        // Crear reserva
        const reserva = await Reserva.create({
            clienteId: nuevoCliente.id,
            paqueteId,
            fechaEvento,
            tipoEvento,
            ubicacion,
            colonia,
            calle,
            notas,
            total,
        }, { transaction: t });

        // Agregar servicios extra
        for (const servicioId of servicios) {
            await ReservaServicio.create({
                reservaId: reserva.id,
                servicioExtraId: servicioId,
                cantidad: 1
            }, { transaction: t });
        }

        await Agenda.create({
            fecha: fechaEvento,
            estado: 'RESERVADO',
            notas: notas || '',
            reservaId: reserva.id
        }, { transaction: t });

        await t.commit();

        res.status(201).json({
            message: 'Reserva creada',
            folio: reserva.folio,
            reserva,
        });

    } catch (error) {
        await t.rollback();
        res.status(500).json({ error: error.message });
    }
};

export const getReservas = async (req, res) => {
    try {
        const reservas = await Reserva.findAll({
            include: [
                { model: Cliente },
                { model: Paquete },
                {
                    model: ServicioExtra,
                    through: { attributes: ['cantidad'] }
                }
            ]
        });

        res.json(reservas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getReservaByFolio = async (req, res) => {
    try {
        const { folio } = req.params;

        const reserva = await Reserva.findOne({
            where: { folio },
            include: [
                { model: Cliente },
                { model: Paquete },
                {
                    model: ServicioExtra,
                    through: { attributes: ['cantidad'] }
                }
            ]
        });

        if (!reserva) {
            return res.status(404).json({ message: 'No encontrada' });
        }

        res.json(reserva);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateReserva = async (req, res) => {
    // Implementar lógica para actualizar reserva
    const t = await Reserva.sequelize.transaction();

    try {
        const { id } = req.params;

        const {
            cliente,
            paqueteId,
            servicios, // [{ id: 1, cantidad: 2 }]
            fechaEvento,
            tipoEvento,
            ubicacion,
            colonia,
            calle,
            total,
            anticipo,
            estado
        } = req.body;

        const reserva = await Reserva.findByPk(id);

        if (!reserva) {
            await t.rollback();
            return res.status(404).json({ message: 'Reserva no encontrada' });
        }

        // Actualizar reserva
        await reserva.update({
            paqueteId,
            fechaEvento,
            tipoEvento,
            ubicacion,
            colonia,
            calle,
            total,
            anticipo,
            estado
        }, { transaction: t });

        // Actualizar cliente (si viene)
        if (cliente) {
            await Cliente.update(cliente, {
                where: { id: reserva.clienteId },
                transaction: t
            });
        }

        // Reemplazar servicios extra
        if (servicios) {
            // eliminar actuales
            await ReservaServicio.destroy({
                where: { reservaId: reserva.id },
                transaction: t
            });

            // insertar nuevos
            for (const s of servicios) {
                await ReservaServicio.create({
                    reservaId: reserva.id,
                    servicioExtraId: s.id,
                    cantidad: s.cantidad || 1
                }, { transaction: t });
            }
        }

        await t.commit();

        res.json({ message: 'Reserva actualizada', reserva });

    } catch (error) {
        await t.rollback();
        res.status(500).json({ error: error.message });
    }
};

export const deleteReserva = async (req, res) => {
    try {
        const { id } = req.params;

        const reserva = await Reserva.findByPk(id);

        if (!reserva) {
            return res.status(404).json({ message: 'No encontrada' });
        }

        await reserva.update({ estado: 'CANCELADA' });

        res.json({ message: 'Reserva cancelada' });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }

};

export const deleteReservaHard = async (req, res) => {
    const t = await Reserva.sequelize.transaction();

    try {
        const { id } = req.params;

        const reserva = await Reserva.findByPk(id);

        if (!reserva) {
            await t.rollback();
            return res.status(404).json({ message: 'No encontrada' });
        }

        // eliminar relaciones primero
        await ReservaServicio.destroy({
            where: { reservaId: id },
            transaction: t
        });

        await reserva.destroy({ transaction: t });

        await t.commit();

        res.json({ message: 'Reserva eliminada completamente' });

    } catch (error) {
        await t.rollback();
        res.status(500).json({ error: error.message });
    }
};
