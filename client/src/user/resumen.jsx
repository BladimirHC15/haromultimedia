import { Button, Card, Descriptions, Divider, Layout, List, Result, Space, Tag } from "antd"
import { HeaderComponent } from "../resources/components/header"
import { Footer } from 'antd/es/layout/layout';
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";

const { Content } = Layout;

export const Resumen = () => {
    const navigate = useNavigate();
    const [reserva, setReserva] = useState({});

    const { folio } = useParams();

    const getReserva = async (folio) => {
        try {
            const response = await fetch(`/reservas/${folio}`);
            const data = await response.json();
            if (response.ok) {
                setReserva(data);
            }
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getReserva(folio);
    }, [folio]);

    return (
        <Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
            <HeaderComponent folio={folio} />
            {!reserva || Object.keys(reserva).length === 0 ?
                (
                    <Content style={{ padding: '40px 20px' }}>
                        <Card style={{ alignContent: 'center', maxWidth: 600, margin: '0 auto' }}>
                            <Result
                                status="404"
                                title='Reserva no encontrada'
                                extra={<Button type="primary" onClick={() => navigate('/', { replace: true })}>Ir al inicio</Button>}
                            />
                        </Card>
                    </Content>
                ) : (


                    <Content style={{ padding: '40px 20px' }}>
                        <Card style={{ alignContent: 'center', maxWidth: 600, margin: '0 auto' }}>
                            <Result
                                status="success"
                                title="¡Reserva registrada!"
                                subTitle={`Tu número de folio es: ${reserva.folio}`}
                            />

                            <Descriptions column={1}>
                                <Descriptions.Item label="Evento">
                                    {reserva?.tipoEvento}
                                </Descriptions.Item>

                                <Descriptions.Item label="Fecha">
                                    {reserva?.fechaEvento}
                                </Descriptions.Item>

                                <Descriptions.Item label="Ubicación">
                                    {reserva?.ubicacion}
                                </Descriptions.Item>

                                <Descriptions.Item label="Total">
                                    {reserva?.total}
                                </Descriptions.Item>

                                <Descriptions.Item label="Estado">
                                    {reserva?.estado}
                                </Descriptions.Item>
                            </Descriptions>

                            <Divider />

                            <List
                                style={{ fontSize: 20 }}
                                header="Servicios adicionales"
                                dataSource={reserva?.servicio_extras || []}
                                renderItem={(item) => (
                                    <List.Item>
                                        <Tag color="volcano" variant="filled" style={{ fontSize: 14 }}>
                                            {item.nombre} - ${item.precio}
                                        </Tag>
                                    </List.Item>
                                )}
                            />

                            <Divider />
                            <Space orientation="vertical" style={{ width: '100%' }}>
                                <Link to={`/reserva/${folio}/anticipo`}>
                                    <Button variant="filled" color="geekblue" block>
                                        Dar anticipo
                                    </Button>
                                </Link>
                                <Button variant="filled" color="geekblue" block>
                                    Modificar reserva
                                </Button>

                                <Button variant="filled" color="geekblue" block>
                                    Solicitar cancelación
                                </Button>
                            </Space>
                        </Card>


                    </Content>
                )}

            {/*  FOOTER */}
            <Footer style={{ textAlign: 'center' }}>
                © {new Date().getFullYear()} Haromedia
            </Footer>
        </Layout>
    )
}