import Agenda from "./agendaModel.js";
import Cliente from "./clienteModel.js";
import Paquete from "./paquetesModel.js";
import Reserva from "./reservaModel.js";
import ReservaServicio from "./reservaServiciosModel.js";
import ServicioExtra from "./serviciosExtModel.js";


Cliente.hasMany(Reserva);
Reserva.belongsTo(Cliente);

Paquete.hasMany(Reserva);
Reserva.belongsTo(Paquete);

Reserva.belongsToMany(ServicioExtra, { through: ReservaServicio });
ServicioExtra.belongsToMany(Reserva, { through: ReservaServicio });

Agenda.belongsTo(Reserva);
Reserva.hasOne(Agenda);