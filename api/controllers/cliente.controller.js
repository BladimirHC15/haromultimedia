import Cliente from "../models/clienteModel.js";

export const createCliente = async (req, res) => {
    try {
        const cliente = await Cliente.create(req.body);
        res.status(201).json(cliente);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getClientes = async (req, res) => {
    const clientes = await Cliente.findAll();
    res.json(clientes);
};