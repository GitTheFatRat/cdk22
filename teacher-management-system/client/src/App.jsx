import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
import { Layout, Menu } from 'antd'
import { TeamOutlined, ApartmentOutlined } from '@ant-design/icons'
import AppRouters from './routes/AppRoutes'

const { Sider, Content, Header } = Layout

function SiderbarMenu() {
    const location = useLocation();
    const navigate = useNavigate();

    const items = [
        { key: '/teachers', icon: <TeamOutlined />, label: 'Giáo viên' },
        { key: '/teacher-positions', icon: <ApartmentOutlined />, label: 'Vị trí công tác' },
    ];

    return (
        <Menu
            theme="light"
            mode="inline"
            selectedKeys={location.pathname}
            items={items}
            onClick={(item) => navigate(item.key)}
            style={{ height: '100%', borderRight: 0 }}
        />
    )
}

export default function App() {
    return (
        <BrowserRouter>
            <Layout style={{ minHeight: '100vh' }}>
                <Header style={{ display: 'flex', alignItems: 'center', background: '#0f2942' }}>
                    <span style={{ color: '#fff', fontWeight: 700, fontSize: 16, letterSpacing: 0.3 }}>
                        Teacher Data Management
                    </span>
                </Header>
                <Layout>
                    <Sider width={220} theme="light">
                        <SidebarMenu />
                    </Sider>
                    <Content style={{ padding: 24, background: '#fff' }}>
                        <AppRoutes />
                    </Content>
                </Layout>
            </Layout>
        </BrowserRouter>
    );
}