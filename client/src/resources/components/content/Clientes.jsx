import {
    Card, Col, Row, Statistic, Typography, Layout,
    Tag, Space, Button,
    Table
} from "antd";
import { EyeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getClientes } from "../../../features/clientes/clientesSlice";


const { Header, Content } = Layout;
const { Title, Paragraph } = Typography;

export const Clientes = () => {
    const [search, setSearch] = useState('');

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getClientes());
    }, [dispatch]);


    const clientesStore = useSelector((state) => state.clientes.data);
    const clientes = clientesStore || [];

    const clientesFiltrados = useMemo(() => {

        const texto = search.trim().toLowerCase();
        if (!texto) {
            return clientes;
        }

        return clientes.filter((cliente) =>
            [
                cliente.nombre,
                cliente.email,
                cliente.telefono
            ]
                .filter(Boolean)
                .some((valor) =>
                    String(valor)
                        .toLowerCase()
                        .includes(texto)
                )
        );
    }, [clientes, search]);

    const handleVer = (cliente) => {
        console.log('Ver cliente:', cliente);
    };

    const handleEditar = (cliente) => {
        console.log('Editar cliente:', cliente);
    };

    const handleEliminar = (cliente) => {
        console.log('Eliminar cliente:', cliente);
    };

    const columns = [
        {
            title: 'Nombre',
            dataIndex: 'nombre',
            key: 'nombre',
            render: (nombre) => (
                <strong>{nombre}</strong>
            )
        },
        {
            title: 'Teléfono',
            dataIndex: 'telefono',
            key: 'telefono'
        },
        {
            title: 'Correo',
            dataIndex: 'email',
            key: 'email'
        },
        {
            title: 'Acciones',
            key: 'acciones',
            width: 180,
            render: (_, cliente) => (
                <Space>

                    <Button
                        type="text"
                        icon={<EyeOutlined />}
                        onClick={() => handleVer(cliente)}
                    />

                    <Button
                        type="text"
                        icon={<EditOutlined />}
                        onClick={() => handleEditar(cliente)}
                    />

                    <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => handleEliminar(cliente)}
                    />

                </Space>
            )
        }
    ];

    return (
        <>
            <Title level={2}>
                Clientes
            </Title>
            {/* Tabla para administrar los clientes */}
            <Row gutter={[24, 24]}>
                <Col xs={24}>
                    <Card>
                        <Table
                            rowKey="id"
                            columns={columns}
                            dataSource={clientesFiltrados}
                            pagination={{
                                pageSize: 10,
                                showSizeChanger: true,
                                showTotal: (total) =>
                                    `Total: ${total} clientes`
                            }}
                            scroll={{
                                x: 700
                            }}
                        />
                    </Card>
                </Col>
            </Row>
        </>
    )
}