import React, { useEffect, useMemo, useState } from 'react';
import {
    Card, Steps, Form, Input, Button, Row, Col,
    Typography, DatePicker, Checkbox, Divider,
    message, Layout, Space, Tag,
    Select
} from 'antd';
import dayjs from 'dayjs';
import { HeaderComponent } from '../resources/components/header';
import { useLocation } from 'react-router-dom';
import { Footer } from 'antd/es/layout/layout';

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;
const { Step } = Steps;
const { TextArea } = Input;


export const Reserva = () => {
    const location = useLocation();
    //const paquete = location.state?.paquete;

    const [current, setCurrent] = useState(0);
    const [form] = Form.useForm();
    const [selectedPackage, setSelectedPackage] = useState(
        location.state?.paquete || null
    );
    //const [selectedPackage, setSelectedPackage] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedExtras, setSelectedExtras] = useState([]);
    const [paquetes, setPaquetes] = useState([]);
    const [extras, setExtras] = useState([]);
    //
    const [colonias, setColonias] = useState([]);
    const [coloniaSeleccionada, setColoniaSeleccionada] = useState("");
    const [cp, setCp] = useState("");

    const getPaquetes = async () => {
        try {
            const response = await fetch('/paquetes');
            const data = await response.json();
            setPaquetes(data);
        } catch (error) {
            console.error('Error al obtener paquetes:', error);
        }
    };

    // Buscar ubicación mediante el codigo Postal.
    const handleCpChange = async (e) => {
        const codigo_postal = e.target.value;
        // solo números
        const limpio = codigo_postal.replace(/\D/g, "");
        setCp(limpio);

        // limpiar si no tiene 5 dígitos
        if (limpio.length !== 5) {

            setColonias([]);

            form.setFieldsValue({
                estado: "",
                ciudad: "",
                colonia: ""
            });

            return;
        }

        if (codigo_postal.length === 5) {
            try {
                const response = await fetch(`/codigo-postal/${limpio}`);

                if (!response.ok) {
                    throw new Error('Error al consultar el código postal');
                }

                const data = await response.json();

                console.log("Respuesta backend:", data);

                setColonias(data.colonias || []);

                // Autollenar los campos de estado y municipio
                form.setFieldsValue({
                    estado: data.estado || "",
                    ciudad: data.ciudad || "",
                });

            } catch (error) {
                console.error("Error al buscar el CP:", error);
                setColonias([]);
                form.setFieldsValue({
                    estado: "",
                    ciudad: "",
                });
            }
        } else {
            setColonias([]);
            form.setFieldsValue({
                estado: "",
                ciudad: "",
            });
        }
    };

    const verificarFecha = async (date) => {
        try {
            const response = await fetch('/reservas/verificar-disponibilidad', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    fechaEvento: date.toISOString()
                })
            });

            const data = await response.json();
            if (!response.ok) {
                message.error(data.message);
                setSelectedDate(null);
                return;
            }

            message.success('Fecha disponible');
            setSelectedDate(date);
        } catch (error) {
            message.error('Error al verificar disponibilidad');
        }
    };

    const getExtras = async () => {
        try {
            const response = await fetch('/servicios');
            const data = await response.json();
            setExtras(data);
        } catch (error) {
            console.log(error);
        }
    }

    const limpiarSeleccion = () => {
        setSelectedPackage(null);
        //setSelectedDate(null);
        setSelectedExtras([]);
        form.resetFields();
    };

    const total = useMemo(() => {

        const packagePrice = Number(selectedPackage?.precio || 0);

        const extrasTotal = selectedExtras.reduce((acc, extraId) => {
            const extra = extras.find((e) => e.id === extraId);

            return acc + Number(extra?.precio || 0);
        }, 0);

        return packagePrice + extrasTotal;

    }, [selectedPackage, selectedExtras, extras]);

    const next = async () => {

        try {

            if (current === 0 && !selectedDate) {
                message.error('Selecciona una fecha disponible para continuar');
                return;
            }

            if (current === 1 && !selectedPackage) {
                message.error('Selecciona un paquete');
                return;
            }

            if (current === 2) {
                await form.validateFields([
                    'nombre',
                    'telefono',
                    'email',
                    'tipoEvento',
                    'fechaEvento',
                    'ubicacion'
                ]);
            }



            setCurrent(current + 1);

        } catch (error) {
            console.log(error);
        }
    };

    const prev = () => {
        setCurrent(current - 1);
    };

    const handleFinish = async () => {
        const values = form.getFieldsValue(true);

        const payload = {
            cliente: {
                nombre: values.nombre,
                telefono: values.telefono,
                email: values.email
            },
            paqueteId: selectedPackage.id,
            servicios: selectedExtras,
            tipoEvento: values.tipoEvento,
            fechaEvento: selectedDate,
            ubicacion: values.cp,
            colonia: values.colonia,
            calle: values.calle,
            notas: values.notas,
            total
        };

        console.log(payload);

        const response = await fetch('/reservas', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        if (!response.ok) {
            message.error(data.message || 'Ocurrió un error');
            return;
        }
        console.log(data)
        message.success(data.message || 'Reserva enviada correctamente');

        // Mandar a whatsapp con mensaje prellenado con los datos de la reserva
        const whatsappMessage = `¡Hola! Me gustaría reservar un evento con los siguientes detalles:

            Paquete: ${selectedPackage.nombre}
            Fecha: ${dayjs(selectedDate).format('DD/MM/YYYY')}
            Tipo de evento: ${values.tipoEvento}
            Ubicación: ${values.cp}, ${values.colonia}, ${values.calle}
            Servicios extra: ${selectedExtras.length > 0
                ? selectedExtras
                    .map((id) => {
                        const extra = extras.find((e) => e.id === id);
                        return extra?.nombre;
                    })
                    .join(', ')
                : 'Sin extras'
            }
            Notas adicionales: ${values.notas || 'Ninguna'}
            Total: $${total.toLocaleString()}

            Mi reserva fue registrada correctamente.

            Para consultar o administrar mi reserva en cualquier momento, puedes ingresar al siguiente enlace:
            http://localhost:3000/reserva/${data.folio}

            ¡Quedo atento(a) a la confirmación!`;
        // numero de la empresa
        const whatsappUrl = `https://wa.me/523112579810?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, '_blank');

        // Redireccionar al resumen de su reserva
        setTimeout(() => {
            window.location.href = `/reserva/${data.folio}`;
        }, 1500);
    };

    useEffect(() => {
        getPaquetes();
        getExtras();
        //console.log(selectedDate)
    }, []);

    useEffect(() => {

        if (selectedPackage) {
            form.setFieldsValue({
                tipoEvento: selectedPackage.tipo,
                fechaEvento: selectedDate
            });
        }
    }, [selectedPackage]);

    return (
        <Layout
            style={{
                minHeight: '100vh',
                background: '#f5f5f5'
            }}
        >
            <HeaderComponent />

            <Content style={{ padding: '40px 20px' }}>

                <div
                    style={{
                        maxWidth: 1200,
                        margin: '0 auto'
                    }}
                >
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleFinish}
                        preserve={true}
                    >

                        {/* HEADER */}
                        <div
                            style={{
                                textAlign: 'center',
                                marginBottom: 40
                            }}
                        >
                            <Paragraph style={{ fontSize: 40 }}>
                                Completa el proceso para apartar tu evento.
                            </Paragraph>
                        </div>

                        {/* STEPS */}
                        <Card
                            style={{
                                borderRadius: 20,
                                marginBottom: 30
                            }}
                        >
                            <Steps
                                current={current}
                                responsive
                                orientation="horizontal"
                                items={[
                                    {
                                        title: 'Fecha'
                                    },
                                    {
                                        title: 'Paquete'
                                    },
                                    {
                                        title: 'Información'
                                    },
                                    {
                                        title: 'Extras'
                                    },
                                    {
                                        title: 'Confirmación'
                                    }
                                ]}
                            />
                        </Card>

                        {/* STEP 1 */}
                        {current === 0 && (
                            <>
                                {/* Verificar disponibilidad de la fecha seleccionada antes de mostrar los paquetes */}
                                <Row gutter={[24, 24]} justify="center">
                                    <Col xs={24} md={12}>
                                        <Card>
                                            <Title level={3}>
                                                Verifica la disponibilidad de tu fecha
                                            </Title>
                                            <Paragraph>
                                                Antes de seleccionar un paquete, ingresa la fecha de tu evento para verificar su disponibilidad.
                                            </Paragraph>
                                            <Form.Item
                                                name="fechaEvento"
                                                label="Fecha del evento"
                                                rules={[
                                                    { required: true, message: 'Por favor, ingresa la fecha del evento' }
                                                ]}
                                            >
                                                {selectedPackage?.id === 7 ? (
                                                    // renderizar un DatePicker que solo permita dias Sábados.
                                                    
                                                    <DatePicker
                                                        style={{ width: '100%' }}
                                                        disabledDate={(current) =>
                                                            current && (current < dayjs().add(1, 'day').startOf('day') || current.day() !== 6)
                                                        }
                                                        onChange={verificarFecha}
                                                    />
                                                ) : (
                                                    <DatePicker
                                                        style={{ width: '100%' }}
                                                        disabledDate={(current) =>
                                                            current && current < dayjs().add(1, 'day').startOf('day')
                                                        }
                                                        onChange={verificarFecha}
                                                    />
                                                )
                                                }
                                            </Form.Item>
                                        </Card>
                                    </Col>
                                </Row>
                            </>
                        )}


                        {current === 1 && (
                            <>

                                {/* Si viene paquete desde el home, mostrar solo ese paquete, si no mostrar todos los paquetes disponibles */}
                                {selectedPackage ? (
                                    <Row gutter={[24, 24]} justify="center">
                                        <Col xs={24} md={8} key={selectedPackage.id} justify="center">
                                            <Card
                                                hoverable
                                                onClick={() => setSelectedPackage(selectedPackage)}
                                                style={{
                                                    borderRadius: 20,
                                                    border:
                                                        selectedPackage?.id === selectedPackage.id
                                                            ? '2px solid #1677ff'
                                                            : '1px solid #eee',
                                                    transition: '0.2s'
                                                }}
                                            >
                                                <Space orientation="vertical" size="middle">

                                                    <Tag color="green-inverse">
                                                        {selectedPackage.tipo}
                                                    </Tag>

                                                    <Title level={4} style={{ margin: 0 }}>
                                                        {selectedPackage.nombre}
                                                    </Title>

                                                    <Paragraph>
                                                        {selectedPackage.descripcion}
                                                    </Paragraph>

                                                    <Title level={3}>
                                                        ${selectedPackage.precio.toLocaleString()}
                                                    </Title>

                                                </Space>
                                            </Card>
                                            <Button
                                                type="primary"
                                                size="large"
                                                style={{ marginTop: 20, width: '100%' }}
                                                onClick={limpiarSeleccion}
                                            >
                                                Cambiar paquete
                                            </Button>
                                        </Col>
                                    </Row>
                                ) :


                                    <Row gutter={[24, 24]}>
                                        {paquetes.map((paquete) => (

                                            <Col xs={24} md={8} key={paquete.id}>
                                                <Card
                                                    hoverable
                                                    onClick={() => setSelectedPackage(paquete)}
                                                    style={{
                                                        borderRadius: 20,
                                                        border:
                                                            selectedPackage?.id === paquete.id
                                                                ? '2px solid #1677ff'
                                                                : '1px solid #eee',
                                                        transition: '0.2s'
                                                    }}
                                                    rules={[{ required: true, message: 'Selecciona un paquete para continuar' }]}
                                                >
                                                    <Form.Item
                                                        name="paquete"
                                                        rules={[{ required: true, message: 'Selecciona un paquete para continuar' }]}
                                                    >
                                                        <Space orientation="vertical" size="middle">

                                                            <Tag color="blue-inverse">
                                                                {paquete.tipo}
                                                            </Tag>

                                                            <Title level={4} style={{ margin: 0 }}>
                                                                {paquete.nombre}
                                                            </Title>

                                                            <Paragraph>
                                                                {paquete.descripcion}
                                                            </Paragraph>

                                                            <Title level={3}>
                                                                ${paquete.precio.toLocaleString()}
                                                            </Title>

                                                        </Space>
                                                    </Form.Item>
                                                </Card>
                                            </Col>

                                        ))}
                                    </Row>
                                }

                            </>
                        )}

                        {/* STEP 2 */}
                        {current === 2 && (
                            <Card

                                style={{ borderRadius: 20 }}
                            >

                                <Row gutter={24}>

                                    <Col xs={24} md={12}>
                                        <Form.Item
                                            name="nombre"
                                            label="Nombre completo"
                                            rules={[
                                                {
                                                    required: true,
                                                    message: 'Ingresa tu nombre'
                                                }
                                            ]}
                                        >
                                            <Input
                                                size="large"
                                                placeholder="Nombre completo"
                                            />
                                        </Form.Item>
                                    </Col>

                                    <Col xs={24} md={12}>
                                        <Form.Item
                                            name="telefono"
                                            label="Teléfono"
                                            rules={[
                                                {
                                                    required: true,
                                                    message: 'Ingresa tu teléfono'
                                                }
                                            ]}
                                        >
                                            <Input
                                                size="large"
                                                placeholder="55 1234 5678"
                                            />
                                        </Form.Item>
                                    </Col>

                                    <Col xs={24} md={12}>
                                        <Form.Item
                                            name="email"
                                            label="Correo electrónico"
                                            rules={[
                                                {
                                                    required: true,
                                                    message: 'Ingresa tu correo'
                                                }
                                            ]}
                                        >
                                            <Input
                                                size="large"
                                                placeholder="correo@ejemplo.com"
                                            />
                                        </Form.Item>
                                    </Col>

                                    <Col xs={24} md={12}>
                                        <Form.Item
                                            name="tipoEvento"
                                            label="Tipo de evento"
                                            rules={[
                                                {
                                                    required: true,
                                                }
                                            ]}
                                        >
                                            <Input readOnly />
                                        </Form.Item>
                                    </Col>

                                    <Col xs={24} md={12}>
                                        <Form.Item
                                            name="fechaEvento"
                                            label="Fecha del evento"
                                            rules={[
                                                {
                                                    required: true,
                                                    message: 'Selecciona una fecha'
                                                }
                                            ]}
                                        >
                                            <DatePicker size='large' style={{ width: '100%' }} readOnly />
                                        </Form.Item>

                                        <Form.Item
                                            name="notas"
                                            label="Notas adicionales"
                                        >
                                            <TextArea
                                                rows={6}
                                                placeholder="Si es necesario puedes contarnos más sobre tu evento, nombre de la iglesia, ubicación, etc..."
                                            />
                                        </Form.Item>
                                    </Col>

                                    <Col xs={24} md={12}>
                                        <Form.Item label="Ubicación" name="cp" rules={[{ required: true, message: 'Campo requerido' }]}>
                                            <Input type="text"
                                                size='large'
                                                placeholder="Ingresa tu código postal"
                                                value={cp}
                                                onChange={handleCpChange}
                                                maxLength={5} />
                                        </Form.Item>

                                        <Form.Item
                                            label="Colonia"
                                            name="colonia"
                                            rules={[{ required: true, message: "Selecciona una colonia" }]}>
                                            <Select
                                                size='large'
                                                value={coloniaSeleccionada || undefined}
                                                onChange={(value) => setColoniaSeleccionada(value)}
                                                placeholder="Selecciona una colonia"

                                                options={colonias.map((colonia) => ({
                                                    label: colonia,
                                                    value: colonia,
                                                }))}
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            label="Calle y número"
                                            name="calle"
                                            rules={[
                                                {
                                                    required: true,
                                                    message: 'Ingresa tu teléfono'
                                                }
                                            ]}>
                                            <Input size='large' placeholder="Ingresa calle y número" />
                                        </Form.Item>
                                    </Col>

                                </Row>

                            </Card>
                        )}

                        {/* STEP 3 */}
                        {current === 3 && (
                            <Card

                                style={{ borderRadius: 20 }}
                            >

                                <Title level={3}>
                                    Servicios extra
                                </Title>

                                <Paragraph>
                                    Personaliza tu experiencia agregando servicios adicionales, si no los nececitas da clic en conitnuar.
                                </Paragraph>

                                <Checkbox.Group
                                    style={{ width: '100%' }}
                                    value={selectedExtras}
                                    onChange={setSelectedExtras}
                                >

                                    <Row gutter={[24, 24]}>

                                        {extras.map((extra) => (
                                            <Col xs={24} md={12} key={extra.id}>

                                                <Card
                                                    hoverable
                                                    style={{ borderRadius: 16 }}
                                                >
                                                    {/* el usuario puede seleccionar una o mas horas extras. */}
                                                    <Checkbox value={extra.id}>
                                                        <Space orientation="vertical">
                                                            <Text strong>
                                                                {extra.nombre}
                                                            </Text>

                                                            <Text>
                                                                ${extra.precio.toLocaleString()}
                                                            </Text>

                                                        </Space>
                                                    </Checkbox>

                                                </Card>

                                            </Col>
                                        ))}

                                    </Row>

                                </Checkbox.Group>

                            </Card>
                        )}

                        {/*STEP 4 */}
                        {current === 4 && (
                            <Card

                                style={{ borderRadius: 20 }}
                            >

                                <Title level={3}>
                                    Resumen de tu reserva
                                </Title>

                                <Divider />

                                <Space orientation="vertical" size="large" style={{ width: '100%' }}>

                                    <div>
                                        <Text strong>Paquete seleccionado:</Text>
                                        <Paragraph>
                                            {selectedPackage?.nombre}
                                        </Paragraph>
                                    </div>

                                    <div>
                                        <Text strong>Servicios extra:</Text>

                                        <div style={{ marginTop: 10 }}>
                                            {
                                                selectedExtras.length > 0
                                                    ? selectedExtras.map((id) => {
                                                        const extra = extras.find((e) => e.id === id);

                                                        return (
                                                            <Tag key={id} color="blue">
                                                                {extra?.nombre}
                                                            </Tag>
                                                        );
                                                    })
                                                    : 'Sin extras'
                                            }
                                        </div>
                                    </div>

                                    <Divider />

                                    <div
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}
                                    >
                                        <Title level={2} style={{ margin: 0 }}>
                                            Total
                                        </Title>

                                        <Title level={2} style={{ margin: 0 }}>
                                            ${total.toLocaleString()}
                                        </Title>
                                    </div>

                                </Space>

                            </Card>
                        )}

                        {/* BOTONES */}
                        <div
                            style={{
                                marginTop: 30,
                                display: 'flex',
                                justifyContent: 'space-between'
                            }}
                        >

                            {
                                current > 0 ? (
                                    <Button
                                        size="large"
                                        onClick={prev}
                                    >
                                        Regresar
                                    </Button>
                                ) : (
                                    <div />
                                )
                            }

                            {
                                current < 4 ? (
                                    <Button
                                        type="primary"
                                        size="large"
                                        onClick={next}
                                    >
                                        Continuar
                                    </Button>
                                ) : (
                                    <Button
                                        type="primary"
                                        size="large"
                                        onClick={() => form.submit()}
                                    >
                                        Confirmar reserva
                                    </Button>
                                )
                            }

                        </div>

                    </Form>
                </div>

            </Content>
            {/*  FOOTER */}
            <Footer style={{ textAlign: 'center' }}>
                © {new Date().getFullYear()} Haromedia
            </Footer>
        </Layout>
    );
}
