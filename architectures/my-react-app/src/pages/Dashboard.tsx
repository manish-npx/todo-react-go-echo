import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Navigate } from 'react-router-dom';
import { MainLayout } from '../components/layouts/MainLayout';

const Dashboard: React.FC = () => {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" />;
    }

    return (
        <MainLayout>
            <div className="dashboard-container">
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <p>Welcome to your dashboard, {user.name}!</p>
                {/* Additional dashboard content goes here */}
            </div>
        </MainLayout>
    );
};

export default Dashboard;