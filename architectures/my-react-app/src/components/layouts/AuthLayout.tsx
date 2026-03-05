import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../common/Header';
import Footer from '../common/Footer';
import './AuthLayout.css'; // Assuming you have a specific CSS file for AuthLayout

const AuthLayout: React.FC = () => {
    return (
        <div className="auth-layout">
            <Header />
            <main className="auth-content">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default AuthLayout;