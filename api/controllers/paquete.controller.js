import Paquete from "../models/paquetesModel.js";

export const getPaquetes = async (req, res) => {
  try {
    const paquetes = await Paquete.findAll({
      where: { activo: true }
    });
    res.json(paquetes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getPaqueteById = async (req, res) => {
  try {
    const { id } = req.params;
    const paquete = await Paquete.findByPk(id);

    if (!paquete) {
      return res.status(404).json({ message: 'Paquete no encontrado' });
    }

    res.json(paquete);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createPaquete = async (req, res) => {
  try {
    const paquete = await Paquete.create(req.body);
    res.status(201).json({ message: 'Paquete creado con éxito', id: paquete.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updatePaquete = async (req, res) => {
  try {
    const { id } = req.params;
    const paquete = await Paquete.findByPk(id);

    if (!paquete) {
      return res.status(404).json({ message: 'Paquete no encontrado' });
    }

    await paquete.update(req.body);
    res.json({ message: 'Paquete actualizado', paquete });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deletePaquete = async (req, res) => {
  try {
    const { id } = req.params;
    await Paquete.destroy({ where: { id } });
    res.json({ message: 'Paquete eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};