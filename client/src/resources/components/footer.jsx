import { Layout } from 'antd';

export const Footer = () => {
    const { Footer } = Layout;

    return (
        <>
            {/*  FOOTER */}
            <Footer style={{ textAlign: 'center' }}>
                © {new Date().getFullYear()} Haromedia
            </Footer>
        </>
    )
}