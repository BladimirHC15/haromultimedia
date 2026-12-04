import React from 'react';
import { Layout, Card, Typography, Menu } from 'antd';
import {
    DashboardOutlined, CalendarOutlined, UserOutlined,
    AppstoreOutlined, GiftOutlined, MessageOutlined,
    SettingOutlined
} from '@ant-design/icons';
import { useState } from 'react';
import { HeaderComponent } from '../resources/components/header';
import { Reservas } from '../resources/components/content/Reservas';
import { Clientes } from '../resources/components/content/Clientes';
import { Paquetes } from '../resources/components/content/Paquetes';
import { Servicios } from '../resources/components/content/ServiciosExtras';
import { Testimonios } from '../resources/components/content/Testimonios';
import { Agenda } from '../resources/components/content/Agenda';
import { Dashboard } from '../resources/components/content/Dashboard';


export const DashboardAdmin = () => {
    const { Content, Sider } = Layout;
    const { Title } = Typography;

    const [selectedKey, setSelectedKey] = useState('dashboard');

    const renderContent = () => {

        switch (selectedKey) {

            case 'dashboard':
                return <Dashboard />

            case 'reservas':
                return <Reservas />

            case 'agenda':
                return <Agenda/>;

            case 'clientes':
                return <Clientes/>;

            case 'paquetes':
                return <Paquetes/>;

            case 'extras':
                return <Servicios/>;

            case 'testimonios':
                return <Testimonios/>;

            case 'configuracion':
                return <Title level={2}>Configuración</Title>;

            default:
                return null;
        }
    };

    return (
        <Layout
            style={{
                minHeight: '100vh',
                background: '#f5f5f5'
            }}
        >
            <HeaderComponent />

            <Layout>

                <Sider
                    width={260}
                    breakpoint="lg"
                    collapsedWidth="0"
                    style={{
                        background: '#001529'
                    }}
                >

                    <Menu
                        theme="dark"
                        mode="inline"
                        selectedKeys={[selectedKey]}
                        onClick={({ key }) => setSelectedKey(key)}
                        items={[
                            {
                                key: 'dashboard',
                                icon: <DashboardOutlined />,
                                label: 'Dashboard'
                            },
                            // {
                            //     key: 'reservas',
                            //     icon: <CalendarOutlined />,
                            //     label: 'Reservas'
                            // },
                            {
                                key: 'agenda',
                                icon: <CalendarOutlined />,
                                label: 'Agenda'
                            },
                            {
                                key: 'clientes',
                                icon: <UserOutlined />,
                                label: 'Clientes'
                            },
                            {
                                key: 'paquetes',
                                icon: <AppstoreOutlined />,
                                label: 'Paquetes'
                            },
                            {
                                key: 'extras',
                                icon: <GiftOutlined />,
                                label: 'Servicios Extras'
                            },
                            {
                                key: 'testimonios',
                                icon: <MessageOutlined />,
                                label: 'Testimonios'
                            },
                            {
                                key: 'configuracion',
                                icon: <SettingOutlined />,
                                label: 'Configuración'
                            }
                        ]}
                    />

                </Sider>

                <Content
                    style={{
                        padding: 30,
                        background: '#f5f5f5'
                    }}
                >

                    <Card
                        style={{
                            minHeight: '80vh',
                            borderRadius: 12
                        }}
                    >
                        {renderContent()}
                    </Card>

                </Content>

            </Layout>
        </Layout>
    )

}