import { Card, Col, Row, Statistic, Typography } from "antd";
import { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getReservas } from "../../../features/reservas/reservasSlice.js";
import { getClientes } from "../../../features/clientes/clientesSlice.js";


export const Dashboard = () => {
    const [paquetes, setPaquetes] = useState([]);
    const [servicos, setServicios] = useState([]);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getReservas());
        dispatch(getClientes());
    }, [dispatch]);

    // obtener las reservas desde el store de Redux
    const reservasStore = useSelector((state) => state.reservas.data);
    const clientesStore = useSelector((state) => state.clientes.data);

    // obtener las paquetes para el dashboard desde la API
    const fetchPaquetes = async () => {
        try {
            const response = await fetch('/paquetes');
            const data = await response.json();
            setPaquetes(data);
        } catch (error) {
            console.error('Error fetching reservas:', error);
        }
    }

    // obtener las servicios para el dashboard desde la API
    const fetchServicios = async () => {
        try {
            const response = await fetch('/servicios');
            const data = await response.json();
            setServicios(data);
        } catch (error) {
            console.error('Error fetching reservas:', error);
        }
    }

    useEffect(() => {
        fetchPaquetes();
        fetchServicios();
    }, []);

    const { Title } = Typography;

    return (
        <>
            <Title level={2}>
                Dashboard
            </Title>

            <Row gutter={[24, 24]}>

                <Col xs={24} md={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Reservas"
                            value={reservasStore.length}
                        />
                    </Card>
                </Col>

                <Col xs={24} md={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Clientes"
                            value={clientesStore.length}
                        />
                    </Card>
                </Col>

                <Col xs={24} md={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Paquetes"
                            value={paquetes.length}
                        />
                    </Card>
                </Col>

                <Col xs={24} md={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Servicios Extras"
                            value={servicos.length}
                        />
                    </Card>
                </Col>

            </Row>
        </>
    )
}