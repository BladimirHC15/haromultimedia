import React, { useEffect, useState } from "react";
import { Layout, Space, Button, Typography, Drawer, Grid, Modal } from "antd";
import { MenuOutlined } from "@ant-design/icons";

import { Link, useLocation, useNavigate } from "react-router-dom";

const { Header } = Layout;
const { Title } = Typography;
const { useBreakpoint } = Grid;

export const HeaderComponent = ({ folio }) => {
    const navigate = useNavigate();
    const screens = useBreakpoint();
    const [open, setOpen] = useState(false);
    const location = useLocation();
    const isAdmin = location.pathname === '/admin/inicio';
    const isReservaPage = location.pathname === '/reserva';
    const isResumenPage = location.pathname === `/reserva/${folio}`;
    const isAnticipoPage = location.pathname === `/reserva/${folio}/anticipo`;

    const scrollToSection = (id) => {
        const section = document.getElementById(id);

        if (section) {
            section.scrollIntoView({
                behavior: 'smooth'
            });
        }
    };

    const handleLogout = () => {
        Modal.confirm({
            title: 'Cerrar sesión',
            content: '¿Estás seguro de que deseas cerrar sesión?',
            okText: 'Sí',
            cancelText: 'Cancelar',

            async onOk() {
                try {
                    await fetch('/logout', {
                        method: 'POST',
                        credentials: 'include',
                    });
                    navigate('/');
                } catch (error) {
                    console.error(error);
                }
            }
        });
    };

    return (
        <>
            <Header
                style={{
                    background: '#000', display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center', padding: screens.md ? '0 40px' : '0 20px', position: 'sticky',
                    top: 0, zIndex: 1000
                }}
            >

                {/*  LOGO */}
                <Title
                    level={3}
                    style={{
                        color: '#fff',
                        margin: 0,
                        fontSize: screens.md ? 28 : 22
                    }}
                >
                    HaroMedia
                </Title>

                {isAdmin ? (
                    <Button variant="filled" color="red" onClick={handleLogout}>
                        Cerrar sesión
                    </Button>
                ) : isReservaPage ? (

                    /* HEADER RESERVA */
                    <div>
                        <Link to="/">
                            <Button type="primary">
                                <span style={{ color: '#fff' }}>
                                    Cancelar
                                </span>
                            </Button>
                        </Link>
                    </div>

                ) : isResumenPage ? (

                    /* HEADER RESUMEN */
                    <div>
                        <Link to="/">
                            <Button type="primary">
                                <span style={{ color: '#fff' }}>
                                    Volver
                                </span>
                            </Button>
                        </Link>
                    </div>

                ) : isAnticipoPage ? (

                    /* HEADER ANTICIPO */
                    <div>
                        <Link to={`/reserva/${folio}`}>
                            <Button type="primary">
                                <span style={{ color: '#fff' }}>
                                    Volver
                                </span>
                            </Button>
                        </Link>
                    </div>
                    
                ) : (

                    /* LANDING */
                    screens.md ? (

                        /* DESKTOP */
                        <Space size="large">

                            <Button
                                type="text"
                                onClick={() => scrollToSection('inicio')}
                            >
                                <span style={{ color: '#ffffff' }}>
                                    Inicio
                                </span>
                            </Button>

                            <Button
                                type="text"
                                onClick={() => scrollToSection('paquetes')}
                            >
                                <span style={{ color: '#fff' }}>
                                    Paquetes
                                </span>
                            </Button>

                            <Button
                                type="text"
                                onClick={() => scrollToSection('contacto')}
                            >
                                <span style={{ color: '#fff' }}>
                                    Contacto
                                </span>
                            </Button>

                            <Link to="/reserva">
                                <Button type="primary">
                                    Reserva
                                </Button>
                            </Link>

                        </Space>

                    ) : (

                        /*  MOBILE */
                        <Button
                            type="text"
                            icon={
                                <MenuOutlined
                                    style={{
                                        color: '#fff',
                                        fontSize: 24
                                    }}
                                />
                            }
                            onClick={() => setOpen(true)}
                        />

                    )

                )
                }

            </Header>

            {/*  DRAWER MOBILE */}
            {
                !isReservaPage && (
                    <Drawer
                        placement="right"
                        open={open}
                        onClose={() => setOpen(false)}
                        size={250}
                        style={{ padding: 20 }}

                    >

                        <Space
                            orientation="vertical"
                            size="large"
                            style={{
                                width: '100%',
                                marginTop: 40
                            }}
                        >

                            <Button
                                block
                                size="large"
                                onClick={() => scrollToSection('inicio')}
                            >
                                Inicio
                            </Button>

                            <Button
                                block
                                size="large"
                                onClick={() => scrollToSection('paquetes')}
                            >
                                Paquetes
                            </Button>

                            <Button
                                block
                                size="large"
                                onClick={() => scrollToSection('contacto')}
                            >
                                Contacto
                            </Button>

                            <Link to="/reserva">
                                <Button
                                    type="primary"
                                    block
                                >
                                    Reserva
                                </Button>
                            </Link>

                        </Space>

                    </Drawer>
                )
            }
        </>
    );
}
