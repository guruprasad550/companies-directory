import React from "react";
import { Layout, Menu } from "antd";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'
import {
    UserOutlined,
    DashboardOutlined,
    SettingOutlined,
} from "@ant-design/icons";

const { Header, Sider, Content } = Layout;

const AppLayoutContent = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { key: "/dashboard", label: "Dashboard", icon: <DashboardOutlined /> },
        { key: "/companies", label: "Companies", icon: <UserOutlined /> },
        { key: "/settings", label: "Settings", icon: <SettingOutlined /> },
    ];

    const currentItem = menuItems.find((i) => i.key === location.pathname);
    const headerTitle = currentItem?.label || "Dashboard";

    return (
        <Layout style={{ minHeight: "100vh" }}>

            {/* LEFT SIDEBAR */}
            <Sider
                width={220}
                style={{
                    position: "fixed",
                    height: "100vh",
                    left: 0,
                    top: 0,
                    bottom: 0,
                }}
            >
                <div style={{ color: "#fff", padding: 16, fontSize: 18 }}>
                    <div className="hero">
                        <img src={heroImg} className="base" width="170" height="179" alt="" />
                        <img src={reactLogo} className="framework" alt="React logo" />
                        <img src={viteLogo} className="vite" alt="Vite logo" />
                    </div>
                    Company App
                </div>

                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    onClick={(e) => navigate(e.key)}
                    items={menuItems}
                />
            </Sider>

            {/* RIGHT SIDE */}
            <Layout style={{ marginLeft: 220 }}>

                {/* HEADER */}
                <Header
                    style={{
                        background: "#fff",
                        padding: "0 20px",
                        borderBottom: "1px solid #eee",
                        textAlign: "start"
                    }}
                >
                    <h3>{headerTitle}</h3>
                </Header>

                {/* CONTENT */}
                <Content style={{ margin: 20 }}>
                    <div
                        style={{
                            padding: 20,
                            background: "#fff",
                            minHeight: "80vh",
                            borderRadius: 8,
                        }}
                    >
                        <Outlet />
                    </div>
                </Content>

            </Layout>
        </Layout>
    );
};

export default AppLayoutContent;