import { useEffect, useState } from 'react';
import {
    Calendar,
    Badge,
    Card,
    Drawer,
    Descriptions,
    List,
    Typography,
    Spin
} from 'antd';

const { Text } = Typography;

export const Agenda = () => {

    const [agenda, setAgenda] = useState([]);
    const [loading, setLoading] = useState(true);

    const [open, setOpen] = useState(false);
    const [selectedDay, setSelectedDay] = useState(null);

    useEffect(() => {
        obtenerAgenda();
    }, []);

    const obtenerAgenda = async () => {

        try {

            const response = await fetch('/agenda');
            const data = await response.json();

            setAgenda(data);

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }

    };

    const getBadgeStatus = (estado) => {

        switch (estado) {

            case 'RESERVADO':
                return 'error';

            case 'PENDIENTE':
                return 'warning';

            case 'CONFIRMADA':
                return 'success';

            default:
                return 'default';

        }

    };

    const cellRender = (value) => {

        const fecha = value.format('YYYY-MM-DD');

        const evento = agenda.find(item => item.fecha === fecha);

        if (!evento) return null;

        return (
            <div>
                <Badge
                    status={getBadgeStatus(evento.estado)}
                    text={evento.estado}
                />
            </div>
        );

    };

    const onSelect = (value) => {

        const fecha = value.format('YYYY-MM-DD');

        const evento = agenda.find(item => item.fecha === fecha);

        setSelectedDay({
            fecha,
            evento
        });

        setOpen(true);

    };

    return (

        <>
            <Card title="Agenda de Reservas">

                {
                    loading ?

                        <Spin />

                        :

                        <Calendar
                            cellRender={cellRender}
                            onSelect={onSelect}
                        />
                }

            </Card>

            <Drawer
                title={selectedDay?.fecha}
                width={500}
                open={open}
                onClose={() => setOpen(false)}
            >

                {

                    !selectedDay?.evento ?

                        <Text>
                            No existe ninguna reserva para esta fecha.
                        </Text>

                        :

                        <>

                            <Descriptions
                                column={1}
                                bordered
                            >

                                <Descriptions.Item label="Estado">
                                    {selectedDay.evento.estado}
                                </Descriptions.Item>

                                <Descriptions.Item label="Cliente">
                                    {selectedDay.evento.reserva?.cliente?.nombre}
                                </Descriptions.Item>

                                <Descriptions.Item label="Teléfono">
                                    {selectedDay.evento.reserva?.cliente?.telefono}
                                </Descriptions.Item>

                                <Descriptions.Item label="Evento">
                                    {selectedDay.evento.reserva?.tipoEvento}
                                </Descriptions.Item>

                                <Descriptions.Item label="Paquete">
                                    {selectedDay.evento.reserva?.paquete?.nombre}
                                </Descriptions.Item>

                                <Descriptions.Item label="Ubicación">
                                    {selectedDay.evento.reserva?.ubicacion}, {selectedDay.evento.reserva?.colonia}, {selectedDay.evento.reserva?.calle}
                                </Descriptions.Item>

                                <Descriptions.Item label="Total">
                                    $
                                    {selectedDay.evento.reserva?.total}
                                </Descriptions.Item>

                            </Descriptions>

                            <br />

                            <List
                                header="Servicios adicionales"
                                bordered
                                dataSource={
                                    selectedDay.evento.reserva?.servicio_extras || []
                                }
                                renderItem={(item) => (

                                    <List.Item>

                                        {item.nombre}

                                        {
                                            item.reserva_servicios &&
                                            ` x${item.reserva_servicios.cantidad}`
                                        }

                                    </List.Item>

                                )}
                            />

                        </>

                }

            </Drawer>

        </>

    );

};