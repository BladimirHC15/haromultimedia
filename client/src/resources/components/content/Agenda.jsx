import { useEffect, useState } from 'react';
import {
    Calendar,
    Badge,
    Card,
    Drawer,
    Descriptions,
    List,
    Typography,
    Spin,
    Button,
    Space,
    Divider
} from 'antd';

const { Text } = Typography;

export const Agenda = () => {

    const [agenda, setAgenda] = useState([]);
    const [loading, setLoading] = useState(true);

    const [open, setOpen] = useState(false);

    const [selectedDay, setSelectedDay] = useState(null);
    const [selectedEvent, setSelectedEvent] = useState(null);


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

        const eventos = agenda.filter(
            item => item.fecha === fecha
        );


        if (eventos.length === 0) {
            return null;
        }


        return (

            <Space orientation="vertical">
                <Badge
                    status="error"
                    text={`${eventos.length} evento${eventos.length > 1 ? 's' : ''}`}
                />
            </Space>
        );

    };


    const onSelect = (value) => {

        const fecha = value.format('YYYY-MM-DD');


        const eventos = agenda.filter(
            item => item.fecha === fecha
        );


        setSelectedDay({
            fecha,
            eventos
        });


        setSelectedEvent(null);

        setOpen(true);

    };


    const verDetalle = (evento) => {

        setSelectedEvent(evento);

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

                size={500}

                open={open}

                onClose={() => {

                    setOpen(false);
                    setSelectedEvent(null);

                }}

            >

                {
                    !selectedEvent ?

                        <>

                            <Text strong>
                                Eventos del día: {selectedDay?.eventos?.length || 0}/3
                            </Text>


                            <Divider />


                            <List

                                bordered

                                dataSource={
                                    selectedDay?.eventos || []
                                }

                                renderItem={(evento) => (

                                    <List.Item>

                                        <Button
                                            block
                                            onClick={() => verDetalle(evento)}
                                        >

                                            {evento.reserva?.cliente?.nombre}
                                            {' - '}
                                            {evento.reserva?.paquete?.nombre}

                                        </Button>

                                    </List.Item>

                                )}

                            />

                        </>


                    :

                        <>

                            <Button
                                onClick={() => setSelectedEvent(null)}
                                style={{
                                    marginBottom: 20
                                }}
                            >
                                ← Regresar
                            </Button>


                            <Descriptions

                                column={1}

                                bordered

                            >

                                <Descriptions.Item label="Estado">

                                    {selectedEvent.estado}

                                </Descriptions.Item>


                                <Descriptions.Item label="Cliente">

                                    {selectedEvent.reserva?.cliente?.nombre}

                                </Descriptions.Item>


                                <Descriptions.Item label="Teléfono">

                                    {selectedEvent.reserva?.cliente?.telefono}

                                </Descriptions.Item>


                                <Descriptions.Item label="Evento">

                                    {selectedEvent.reserva?.tipoEvento}

                                </Descriptions.Item>


                                <Descriptions.Item label="Paquete">

                                    {selectedEvent.reserva?.paquete?.nombre}

                                </Descriptions.Item>


                                <Descriptions.Item label="Ubicación">

                                    <>

                                        <p>
                                            {selectedEvent.reserva?.ubicacion},
                                            {' '}
                                            {selectedEvent.reserva?.colonia},
                                            {' '}
                                            {selectedEvent.reserva?.calle}
                                        </p>


                                        <iframe

                                            title="Ubicación del evento"

                                            width="100%"

                                            height="250"

                                            style={{
                                                border: 0,
                                                borderRadius: 12,
                                                marginTop: 10
                                            }}

                                            loading="lazy"

                                            src={
                                                `https://www.google.com/maps?q=${encodeURIComponent(
                                                    `${selectedEvent.reserva?.ubicacion},
                                                    ${selectedEvent.reserva?.colonia},
                                                    ${selectedEvent.reserva?.calle}`
                                                )}&output=embed`
                                            }

                                        />

                                    </>

                                </Descriptions.Item>


                                <Descriptions.Item label="Notas">

                                    {selectedEvent.reserva?.notas}

                                </Descriptions.Item>


                                <Descriptions.Item label="Anticipo">

                                    $
                                    {selectedEvent.reserva?.anticipo}

                                </Descriptions.Item>


                                <Descriptions.Item label="Total">

                                    $
                                    {selectedEvent.reserva?.total}

                                </Descriptions.Item>


                            </Descriptions>


                            <br />


                            <List

                                header="Servicios extras"

                                bordered

                                dataSource={
                                    selectedEvent.reserva?.servicio_extras || []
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