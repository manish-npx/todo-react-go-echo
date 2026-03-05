import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css'; // Assuming you have a specific CSS file for Home component

const Home: React.FC = () => {
    return (
        <div className="home-container">
            <h1>Welcome to My React App</h1>
            <p>This is the home page of the application.</p>
            <Link to="/login" className="btn btn-primary">Login</Link>
            <Link to="/dashboard" className="btn btn-secondary">Dashboard</Link>
        </div>
    );
};

export default Home;