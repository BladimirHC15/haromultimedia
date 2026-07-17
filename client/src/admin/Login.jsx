import React, { useState } from 'react';
import {
    Layout, Card, Typography, Form, Input,
    Button, Row, Col, Divider, Checkbox, message
} from 'antd';

import {
    UserOutlined,
    LockOutlined,
    CameraOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Content } = Layout;
const { Title, Paragraph } = Typography;

export const LoginAdmin = () => {
    const [inputs, setInputs] = useState({ email: '', password: '' });
    //const [messageApi, contextHolder] = message.useMessage();

    const navigate = useNavigate();

    const handleChange = (e) => {
        setInputs({ ...inputs, [e.target.name]: e.target.value });
    }


    const onFinish = async (values) => {
        const { email, password } = values;

        try {

            const response = await fetch('/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    email,
                    password
                }),
            });
            const data = await response.json();

            if (response.ok) {
                message.success(
                    data.message || 'Inicio de sesión correcto'
                );
                navigate('/admin/inicio');
                return;
            }

            message.error(
                data.message || 'Credenciales incorrectas'
            );

        } catch (error) {
            console.log('Error:', error);
            message.error(
                error?.message || 'Error al conectar con el servidor'
            );
        }
    };

    return (
        <Layout
            style={{
                minHeight: '100vh',
                background: '#0f0f0f'
            }}
        >
            <Content>
                <Row
                    style={{
                        minHeight: '100vh'
                    }}
                >
                    {/* LADO IZQUIERDO */}
                    <Col
                        xs={0}
                        md={12}
                        lg={14}
                        style={{
                            background: 'linear-gradient(135deg, #000000, #1f1f1f)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: 40,
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        <div
                            style={{
                                position: 'absolute',
                                width: 400,
                                height: 400,
                                borderRadius: '50%',
                                background: 'rgba(255,255,255,0.03)',
                                top: -120,
                                left: -120
                            }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                width: 300,
                                height: 300,
                                borderRadius: '50%',
                                background: 'rgba(255,255,255,0.02)',
                                bottom: -100,
                                right: -100
                            }}
                        />
                        <div
                            style={{
                                maxWidth: 500,
                                zIndex: 2
                            }}
                        >
                            <div
                                style={{
                                    width: 80,
                                    height: 80,
                                    borderRadius: 20,
                                    background: '#fff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: 30
                                }}
                            >
                                <CameraOutlined
                                    style={{
                                        fontSize: 36,
                                        color: '#000'
                                    }}
                                />
                            </div>
                            <Title
                                style={{
                                    color: '#fff',
                                    fontSize: 48,
                                    marginBottom: 10,
                                    lineHeight: 1.1
                                }}
                            >
                                Haromultimedia
                            </Title>
                            <h3 className='mb-3' style={{ color: 'lightgrey' }}>Foto & Video Studio</h3>
                            <Paragraph
                                style={{
                                    color: '#cfcfcf',
                                    fontSize: 18,
                                    lineHeight: 1.8
                                }}
                            >
                                Administra reservas, paquetes, clientes y fechas importantes desde un solo lugar.
                            </Paragraph>
                            <Divider
                                style={{
                                    borderColor: 'rgba(255,255,255,0.1)'
                                }}
                            />
                            {/* <Row gutter={[16, 16]}>
                                <Col span={12}>
                                    <Card

                                        style={{
                                            background: 'rgba(255,255,255,0.05)',
                                            color: '#fff',
                                            borderRadius: 18
                                        }}
                                    >
                                        <Title level={3} style={{ color: '#fff', margin: 0 }}>
                                            +120
                                        </Title>

                                        <Paragraph style={{ color: '#bbb', margin: 0 }}>
                                            Eventos cubiertos
                                        </Paragraph>
                                    </Card>
                                </Col>
                                <Col span={12}>
                                    <Card

                                        style={{
                                            background: 'rgba(255,255,255,0.05)',
                                            color: '#fff',
                                            borderRadius: 18
                                        }}
                                    >
                                        <Title level={3} style={{ color: '#fff', margin: 0 }}>
                                            5★
                                        </Title>

                                        <Paragraph style={{ color: '#bbb', margin: 0 }}>
                                            Clientes satisfechos
                                        </Paragraph>
                                    </Card>
                                </Col>
                            </Row> */}

                        </div>
                    </Col>

                    {/* LOGIN */}
                    <Col
                        xs={24}
                        md={12}
                        lg={10}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: 24
                        }}
                    >

                        <Card
                            style={{
                                width: '100%',
                                maxWidth: 450,
                                borderRadius: 28,
                                boxShadow: '0 10px 40px rgba(0,0,0,0.25)',
                                overflow: 'hidden'
                            }}
                        >

                            <div style={{ marginBottom: 35 }}>
                                <Title level={2} style={{ marginBottom: 5 }}>
                                    Bienvenido
                                </Title>

                                <Paragraph style={{ color: '#777', fontSize: 16 }}>
                                    Inicia sesión para acceder al panel administrativo.
                                </Paragraph>
                            </div>

                            <Form
                                layout="vertical"
                                onFinish={onFinish}
                            >
                                <Form.Item
                                    name="email"
                                    label="Correo"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Ingresa tu correo'
                                        }
                                    ]}
                                >
                                    <Input
                                        onChange={(e) => handleChange(e)}
                                        size="large"
                                        prefix={<UserOutlined />}
                                        placeholder="correo@ejemplo.com"
                                        style={{
                                            borderRadius: 12,
                                            height: 50
                                        }}
                                    />
                                </Form.Item>

                                <Form.Item
                                    name="password"
                                    label="Contraseña"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Ingresa tu contraseña'
                                        }
                                    ]}
                                >
                                    <Input.Password
                                        onChange={(e) => handleChange(e)}
                                        size="large"
                                        prefix={<LockOutlined />}
                                        placeholder="********"
                                        style={{
                                            borderRadius: 12,
                                            height: 50
                                        }}
                                    />
                                </Form.Item>

                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: 20
                                    }}
                                >
                                    <Checkbox>
                                        Recordarme
                                    </Checkbox>

                                    <a href="#">
                                        ¿Olvidaste tu contraseña?
                                    </a>
                                </div>

                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    size="large"
                                    block
                                    style={{
                                        height: 50,
                                        borderRadius: 12,
                                        fontWeight: 600,
                                        fontSize: 16
                                    }}
                                >
                                    Ingresar
                                </Button>
                            </Form>
                        </Card>
                    </Col>
                </Row>
            </Content>
        </Layout>
    );
}
