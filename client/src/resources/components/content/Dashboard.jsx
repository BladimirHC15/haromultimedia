import { Card, Col, Row, Statistic, Typography } from "antd";


export const Dashboard = () => {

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
                            value={15}
                        />
                    </Card>
                </Col>

                <Col xs={24} md={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Clientes"
                            value={42}
                        />
                    </Card>
                </Col>

                <Col xs={24} md={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Paquetes"
                            value={6}
                        />
                    </Card>
                </Col>

                <Col xs={24} md={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Servicios Extras"
                            value={10}
                        />
                    </Card>
                </Col>

            </Row>
        </>
    )
}