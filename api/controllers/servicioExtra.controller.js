import ServicioExtra from "../models/serviciosExtModel.js";

export const getServicios = async (req, res) => {
  const data = await ServicioExtra.findAll();
  res.json(data);
};

export const createServicio = async (req, res) => {
  const servicio = await ServicioExtra.create(req.body);
  res.status(201).json(servicio);
};

export const updateServicio = async (req, res) => {
  const { id } = req.params;
  const servicio = await ServicioExtra.findByPk(id);

  if (!servicio) return res.status(404).json({ message: 'No existe' });

  await servicio.update(req.body);
  res.json(servicio);
};

export const deleteServicio = async (req, res) => {
  const { id } = req.params;
  await ServicioExtra.destroy({ where: { id } });
  res.json({ message: 'Eliminado' });
};