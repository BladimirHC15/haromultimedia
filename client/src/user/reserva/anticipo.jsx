import { Layout, Card, Typography, Descriptions } from 'antd';
import { HeaderComponent } from '../../resources/components/header';
import { useParams } from 'react-router-dom';

const { Content } = Layout;
const { Title, Paragraph } = Typography;

export const Anticipo = () => {

    const { folio } = useParams();

    return (
        <Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
            <HeaderComponent folio={folio} />
            <Content style={{ padding: '40px 20px' }}>
                {/* Información de la transferencia bancaria para el anticipo de la reserva.
                Por favor, realiza la transferencia a la siguiente cuenta bancaria y 
                envía el comprobante a nuestro correo electrónico para confirmar tu reserva. */}
                <Card style={{ alignContent: 'center', maxWidth: 600, margin: '0 auto' }}>
                    <Title level={2} style={{ textAlign: 'center' }}>Información de la transferencia bancaria</Title>
                    <Paragraph style={{ textAlign: 'center', fontSize: 16, marginTop: 20 }}>
                        Por favor, realiza la transferencia a la siguiente cuenta bancaria y envía el comprobante a nuestro correo electrónico para confirmar tu reserva.
                    </Paragraph>
                    <Descriptions className='mt-5' column={1}>
                        <Descriptions.Item label="Banco">Banco de Ejemplo</Descriptions.Item>
                        <Descriptions.Item label="Número de cuenta">1234567890</Descriptions.Item>
                        <Descriptions.Item label="CLABE interbancaria">012345678901234567</Descriptions.Item>
                        <Descriptions.Item label="Titular de la cuenta">Nombre del Titular</Descriptions.Item>
                        <Descriptions.Item label="WhatsApp de contacto">
                            <a href="https://wa.me/523228868661" target="_blank" rel="noopener noreferrer">
                                +52 322 886 8661
                            </a>
                        </Descriptions.Item>
                    </Descriptions>
                    <Paragraph style={{ textAlign: 'center', marginTop: 20 }}>
                        Una vez que hayas realizado la transferencia, por favor envía el comprobante a nuestro WhatsApp de contacto para confirmar tu reserva.
                    </Paragraph>
                </Card>
            </Content>
        </Layout>
    );
}