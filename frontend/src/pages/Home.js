import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getUser } from '../utils/auth';
import '../styles/dashboard.css';

function Home() {
  const user = getUser();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="dashboard-page">
      <Navbar username={user?.username} />
      <main className="dashboard-content">
        <div className="welcome-section">
          <span className="greeting-tag">{greeting} 👋</span>
          <h1>Welcome back, <span>{user?.username}</span></h1>
          <p>You're successfully authenticated. Explore your dashboard below.</p>
        </div>

        <div className="cards-grid">
          <div className="dash-card accent-blue">
            <div className="card-icon">🔐</div>
            <h3>Session Active</h3>
            <p>Your session is secure and active.</p>
          </div>
          <div className="dash-card accent-green">
            <div className="card-icon">👤</div>
            <h3>View Profile</h3>
            <p>See your complete profile details.</p>
            <Link to="/profile" className="card-link">Go to Profile →</Link>
          </div>
          <div className="dash-card accent-amber">
            <div className="card-icon">✦</div>
            <h3>Account ID</h3>
            <p>User ID: <strong>{user?.userId || 'N/A'}</strong></p>
          </div>
        </div>

        <div className="info-banner">
          <span>ℹ️</span>
          <p>This is your protected home page. Only authenticated users can access this page. 
             Your session is stored securely in browser storage.</p>
        </div>
      </main>
    </div>
  );
}

export default Home;
