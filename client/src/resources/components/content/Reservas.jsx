import { Button, Card, Col, Input, Row, Space, Table, Tag, Typography, message } from "antd";
import {
    SearchOutlined,
    EyeOutlined,
    EditOutlined,
    DeleteOutlined
} from '@ant-design/icons';
import dayjs from "dayjs";
import { useEffect, useState } from "react";


export const Reservas = () => {
    const [reservas, setReservas] = useState([]);
    const [filteredReservas, setFilteredReservas] = useState([]);
    const [loading, setLoading] = useState(false);

    const { Title } = Typography;

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await fetch('/reservas');
            const data = await res.json();
            setReservas(data);
            setFilteredReservas(data);
        } catch (error) {
            message.error('Error cargando datos');
        } finally {
            setTimeout(() => {
                setLoading(false);
            }, 1000)
        }
    };

    const handleSearch = (e) => {
        const value = e.target.value.toLowerCase();

        const filtered = reservas.filter((reserva) => {
            return (
                reserva.cliente.nombre.toLowerCase().includes(value) ||
                reserva.paquete.nombre.toLowerCase().includes(value) ||
                reserva.tipoEvento.toLowerCase().includes(value) ||
                reserva.estado.toLowerCase().includes(value) ||
                reserva.ubicacion.toLowerCase().includes(value)
            );
        });

        setFilteredReservas(filtered);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const columns = [
        // {
        //     width: 100,
        //     title: 'Acción',
        //     key: 'action',
        //     render: (record) => (
        //         <>
        //             <Space>
        //                 <Button className="mt-1" size="small" shape="round" variant="solid"
        //                     color="orange">
        //                     Editar
        //                 </Button>
        //             </Space>
        //         </>
        //     ),
        // },
        // {
        //     title: 'Id',
        //     dataIndex: 'id',
        //     key: 'id'
        // },
        {
            title: 'Tipo evento',
            dataIndex: 'tipoEvento',
            key: 'tipoEvento',
            width: '20px'

        },
        {
            title: 'Ubicación',
            dataIndex: 'ubicacion',
            key: 'ubicacion'
        },
        {
            title: 'Estado',
            dataIndex: 'estado',
            key: 'estado',
            width: '20px',
            render: (estado) => {
                let color = '';

                switch (estado) {
                    case 'PENDIENTE':
                        color = 'orange';
                        break;
                    case 'CONFIRMADA':
                        color = 'green';
                        break;
                    case 'CANCELADA':
                        color = 'red';
                        break;
                    default:
                        color = 'default';
                }

                return <Tag color={color}>{estado}</Tag>;
            }
        },
        {
            title: 'Anticipo',
            dataIndex: 'atnicipo',
            key: 'atnicipo'
        },
        {
            title: 'Total',
            dataIndex: 'total',
            key: 'total'
        },
        {
            title: 'Notas',
            dataIndex: 'notas',
            key: 'notas'
        },
        {
            title: 'Fecha de evento',
            dataIndex: 'fechaEvento',
            key: 'fechaEvento',
            render: (fecha) => dayjs(fecha).format('DD/MM/YYYY'),
        },
    ]

    return (

        <Card
            style={{
                borderRadius: 12
            }}
        >

            <Row
                justify="space-between"
                align="middle"
                gutter={[16, 16]}
                style={{
                    marginBottom: 24
                }}
            >

                <Col>

                    <Input
                        placeholder="Buscar reserva..."
                        prefix={<SearchOutlined />}
                        style={{
                            width: 300
                        }}
                        onChange={handleSearch}
                    />

                </Col>

            </Row>

            <Table
                columns={columns}
                dataSource={filteredReservas}
                rowKey="id"
                bordered
                pagination={{
                    pageSize: 10,
                    showSizeChanger: true
                }}
                scroll={{
                    x: 1000
                }}
            />

        </Card>

    );
}