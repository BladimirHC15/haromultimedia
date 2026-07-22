import express from "express";
import { createUser, login, logoutUser } from "../controllers/loginController.js";
import { createReserva, deleteReserva, deleteReservaHard, getReservaByFolio, getReservas, updateReserva, verificarFecha } from "../controllers/reserva.controller.js";
import { createPaquete, deletePaquete, getPaqueteById, getPaquetes, updatePaquete } from "../controllers/paquete.controller.js";
import { createCliente, getClientes } from "../controllers/cliente.controller.js";
import { createServicio, deleteServicio, getServicios, updateServicio } from "../controllers/servicioExtra.controller.js";
import { createTestimonio, deleteTestimonio, getTestimonioById, getTestimonios, updateTestimonio } from "../controllers/testimonios.controller.js";
import { verifyToken } from "../middelwares/verifyToken.js";
import { getAgenda } from "../controllers/agenda.controller.js";
import { getCodigoPostalByCP } from "../controllers/cpController.js";

const router = express.Router();

// Codigos postales
router.get('/codigo-postal/:cp', getCodigoPostalByCP);

//Login paths
router.post('/login', login);
router.post('/register', createUser);
router.get("/check-auth", verifyToken, (req, res) => {
  res.json({authenticated: true, user: req.user});
});
router.post('/logout', logoutUser);

// Clientes paths
router.post('/clientes', createCliente);
router.get('/clientes', getClientes);

// Servicios paths
router.get('/servicios', getServicios);
router.post('/servicios', createServicio);
router.put('/servicios/:id', updateServicio);
router.delete('/servicios/:id', deleteServicio);

// Paquetes paths
router.get('/paquetes', getPaquetes);
router.get('/paquetes/:id', getPaqueteById);
router.post('/paquetes', createPaquete);
router.put('/paquetes/:id', updatePaquete);
router.delete('/paquetes/:id', deletePaquete);

// Reservas paths
router.post('/reservas', createReserva);
router.get('/reservas', getReservas);
router.get('/reservas/:folio', getReservaByFolio);
router.put('/reservas/:id', updateReserva);
router.put('/reservas/:id', deleteReservaHard);
router.delete('/cambioReservas/:id', deleteReserva);
router.post('/reservas/verificar-disponibilidad', verificarFecha);

// Testimonios paths
// router.get('/', getTestimonios);
// router.get('/:id', getTestimonioById);
// router.post('/', createTestimonio);
// router.put('/:id', updateTestimonio);
// router.delete('/:id', deleteTestimonio);

// Agenda paths
router.get('/agenda', getAgenda)

export default router;
