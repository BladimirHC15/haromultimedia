import { useState, useEffect } from 'react';
import { Layout, Typography, Row, Col, Card, Button, Space, Carousel, Tag } from 'antd';
import {
    CameraOutlined,
    VideoCameraOutlined,
    StarOutlined
} from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { HeaderComponent } from './components/header';
import img1 from '../assets/img_4.jpg';
import img2 from '../assets/img_2.jpg';
import img3 from '../assets/img_3.jpg';
import img4 from '../assets/img_5.jpg';
import img5 from '../assets/img_7.jpg';
import { Footer } from './components/footer';


const { Header, Content } = Layout;
const { Title, Paragraph } = Typography;

export const Home = () => {
    const navigate = useNavigate();
    const [paquetes, setPaquetes] = useState([]);
    const [paqueteSeleccionado, setPaqueteSeleccionado] = useState(null);

    // obtener paquetes y extras desde la API
    const getPaquetes = async () => {
        try {
            const response = await fetch('/paquetes');
            const data = await response.json();
            setPaquetes(data);
        } catch (error) {
            console.error('Error al obtener paquetes:', error);
        }
    };

    useEffect(() => {
        getPaquetes();
    }, []);

    return (
        <Layout>

            {/* HEADER */}
            <HeaderComponent />

            <Content>

                {/* HERO */}
                <div
                    style={{
                        minHeight: '80vh',
                        background: 'linear-gradient(135deg, #000, #434343)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        padding: '20px'
                    }}
                    id='inicio'
                >
                    <div
                        style={{
                            width: '100%',
                            maxWidth: 1300,
                            margin: '0 auto'
                        }}
                    >
                        <Row
                            gutter={[40, 40]}
                            align="middle"
                        >
                            {/*  TEXTO */}
                            <Col xs={24} md={12}>
                                <Title style={{ color: '#fff' }}>
                                    Capturamos los momentos más importantes de tu vida
                                </Title>

                                <Paragraph
                                    style={{
                                        color: '#ddd',
                                        fontSize: 18,
                                        lineHeight: 1.6
                                    }}
                                >
                                    Especialistas en XV años y bodas.
                                    Fotografía y video profesional
                                    que cuentan tu historia.
                                </Paragraph>
                            </Col>
                            {/* CARRUSEL */}
                            <Col xs={24} md={12}>

                                <Carousel
                                    autoplay
                                    dots
                                    effect="scrollx"
                                >
                                    <div>
                                        <img
                                            src={img1}
                                            alt="evento 1"
                                            style={{
                                                width: '100%',
                                                height: 600,
                                                objectFit: 'cover',
                                                borderRadius: 20
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <img
                                            src={img2}
                                            alt="evento 2"
                                            style={{
                                                width: '100%',
                                                height: 600,
                                                objectFit: 'cover',
                                                borderRadius: 20
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <img
                                            src={img3}
                                            alt="evento 3"
                                            style={{
                                                width: '100%',
                                                height: 600,
                                                objectFit: 'cover',
                                                borderRadius: 20
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <img
                                            src={img4}
                                            alt="evento 3"
                                            style={{
                                                width: '100%',
                                                height: 600,
                                                objectFit: 'cover',
                                                borderRadius: 20
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <img
                                            src={img5}
                                            alt="evento 3"
                                            style={{
                                                width: '100%',
                                                height: 600,
                                                objectFit: 'cover',
                                                borderRadius: 20
                                            }}
                                        />
                                    </div>
                                </Carousel>
                            </Col>
                        </Row>
                    </div>
                </div>

                {/* PAQUETES */}
                <div id='paquetes' style={{ padding: '60px 20px', maxWidth: 1200, margin: '0 auto' }}>
                    <Title level={2} style={{ textAlign: 'center' }}>
                        Nuestros Paquetes
                    </Title>

                    <Row gutter={[24, 24]}>
                        {paquetes.map((paquete) => (
                            <Col xs={24} sm={12} md={8} key={paquete.id} >
                                <Card
                                    hoverable
                                    cover={
                                        <div
                                            style={{
                                                height: 200,
                                                background: '#ccc',
                                                display: 'flex',
                                            }}
                                        />
                                    }
                                >
                                    <Title level={3}>
                                        {paquete.nombre}
                                    </Title>
                                    <Tag variant='outlined' color="geekblue" className='mb-3'>
                                        {paquete.tipo}
                                    </Tag>

                                    <Paragraph>
                                        {paquete.descripcion}
                                    </Paragraph>

                                    <Title level={4}>
                                        ${paquete.precio}
                                    </Title>

                                    <Button
                                        type="primary"
                                        block
                                        onClick={() => navigate('/reserva', { state: { paquete } })}
                                    >
                                        Seleccionar
                                    </Button>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </div>

                {/*  SERVICIOS EXTRA */}
                {/* <div id='servicios' style={{ background: '#f5f5f5', padding: '60px 20px' }}>
                    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                        <Title level={2} style={{ textAlign: 'center' }}>
                            Servicios Extra
                        </Title>

                        <Row gutter={[24, 24]}>
                            <Col xs={24} md={8}>
                                <Card>
                                    <CameraOutlined style={{ fontSize: 30 }} />
                                    <Title level={4}>Sesión Previa</Title>
                                    <Paragraph>
                                        Captura momentos antes del evento con una sesión profesional.
                                    </Paragraph>
                                </Card>
                            </Col>

                            <Col xs={24} md={8}>
                                <Card>
                                    <VideoCameraOutlined style={{ fontSize: 30 }} />
                                    <Title level={4}>Video Drone</Title>
                                    <Paragraph>
                                        Tomas aéreas cinematográficas para un resultado espectacular.
                                    </Paragraph>
                                </Card>
                            </Col>

                            <Col xs={24} md={8}>
                                <Card>
                                    <StarOutlined style={{ fontSize: 30 }} />
                                    <Title level={4}>Álbum Premium</Title>
                                    <Paragraph>
                                        Recuerdos impresos con la mejor calidad.
                                    </Paragraph>
                                </Card>
                            </Col>
                        </Row>
                    </div>
                </div> */}

                {/* Contacto */}
                <div
                    id="contacto"
                    style={{
                        padding: '80px 20px',
                        background: '#111',
                        color: '#fff'
                    }}
                >
                    <div
                        style={{
                            maxWidth: 1200,
                            margin: '0 auto'
                        }}
                    >
                        <Title
                            level={2}
                            style={{
                                color: '#fff',
                                textAlign: 'center',
                                marginBottom: 50
                            }}
                        >
                            Contacto
                        </Title>

                        <Row gutter={[32, 32]} align="middle">

                            {/* 🔹 INFORMACIÓN */}
                            <Col xs={24} md={12}>
                                <Space
                                    orientation="vertical"
                                    size="large"
                                    style={{ width: '100%' }}
                                >
                                    <div>
                                        <Title level={4} style={{ color: '#fff' }}>
                                            Dirección
                                        </Title>

                                        <Paragraph style={{ color: '#ccc', fontSize: 16 }}>
                                            Av. Hidalgo 89 A Norte, Centro, 63780<br />
                                            Xalisco, Nay
                                        </Paragraph>
                                    </div>

                                    <div>
                                        <Title level={4} style={{ color: '#fff' }}>
                                            Oficina virtual
                                        </Title>

                                        <Paragraph style={{ color: '#ccc', fontSize: 16 }}>
                                            Bucerías, Nayarit
                                        </Paragraph>
                                    </div>

                                    <div>
                                        <Title level={4} style={{ color: '#fff' }}>
                                            Teléfono
                                        </Title>

                                        <Paragraph style={{ color: '#ccc', fontSize: 16 }}>
                                            +52 322 886 8661
                                        </Paragraph>
                                    </div>

                                    <div>
                                        <Title level={4} style={{ color: '#fff' }}>
                                            Correo
                                        </Title>

                                        <Paragraph style={{ color: '#ccc', fontSize: 16 }}>
                                            haromultimedia@hotmail.com
                                        </Paragraph>
                                    </div>

                                    <div>
                                        <Title level={4} style={{ color: '#fff' }}>
                                            Horarios
                                        </Title>

                                        <Paragraph style={{ color: '#ccc', fontSize: 16 }}>
                                            Lunes a Sábado<br />
                                            10:00 AM - 06:00 PM
                                        </Paragraph>
                                    </div>
                                </Space>
                            </Col>

                            {/*  MAPA */}
                            <Col xs={24} md={12}>
                                <div
                                    style={{
                                        overflow: 'hidden',
                                        minHeight: 350,
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                                    }}
                                >
                                    <iframe
                                        title="Ubicación"
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2272.7549615427697!2d-104.90026011639003!3d21.449335703692185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8427312f63c00001%3A0x6a3d94329690249c!2sVideo%20y%20Foto%20Haro%20Media!5e0!3m2!1ses!2smx!4v1784309323010!5m2!1ses!2smx"
                                        width="100%"
                                        height="400"
                                        style={{ border: 0, borderRadius: 12 }}
                                        loading="lazy"
                                        allowFullScreen
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                            </Col>

                        </Row>
                    </div>
                </div>

                {/*  CTA FINAL */}
                <div
                    style={{
                        background: '#000',
                        color: '#fff',
                        padding: '60px 20px',
                        textAlign: 'center'
                    }}
                >
                    <Title style={{ color: '#fff' }}>
                        ¿Listo para reservar tu fecha?
                    </Title>

                    <Paragraph style={{ color: '#ccc' }}>
                        Agenda ahora y asegura tu evento con nosotros.
                    </Paragraph>

                    <Link to={'/reserva'}>
                        <Button type="primary" size="large">
                            Reservar ahora
                        </Button>
                    </Link>
                </div>

            </Content>

            <Footer />

        </Layout>
    );
};