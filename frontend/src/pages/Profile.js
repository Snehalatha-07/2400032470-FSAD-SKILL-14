import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { getUser } from '../utils/auth';
import '../styles/dashboard.css';

function Profile() {
  const user = getUser();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch(`/api/auth/profile/${user?.userId}`);
        const data = await response.json();
        if (response.ok) {
          setProfile(data);
        } else {
          setError(data.message || 'Failed to load profile.');
        }
      } catch (err) {
        setError('Server error. Make sure backend is running on port 8080.');
      } finally {
        setLoading(false);
      }
    };
    if (user?.userId) fetchProfile();
    else setLoading(false);
  }, [user?.userId]);

  return (
    <div className="dashboard-page">
      <Navbar username={user?.username} />
      <main className="dashboard-content">
        <div className="welcome-section">
          <span className="greeting-tag">Your Account</span>
          <h1>Profile <span>Details</span></h1>
          <p>Your personal information fetched from the database.</p>
        </div>

        {loading && (
          <div className="profile-loading">
            <div className="loader" />
            <p>Fetching your profile...</p>
          </div>
        )}

        {error && <div className="alert alert-error">{error}</div>}

        {!loading && profile && (
          <div className="profile-card">
            <div className="profile-avatar">
              {profile.fullName?.charAt(0).toUpperCase() || profile.username?.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <h2>{profile.fullName}</h2>
              <span className="profile-badge">@{profile.username}</span>
            </div>
            <div className="profile-fields">
              <div className="profile-field">
                <label>User ID</label>
                <span>{profile.id}</span>
              </div>
              <div className="profile-field">
                <label>Full Name</label>
                <span>{profile.fullName}</span>
              </div>
              <div className="profile-field">
                <label>Username</label>
                <span>{profile.username}</span>
              </div>
              <div className="profile-field">
                <label>Email Address</label>
                <span>{profile.email}</span>
              </div>
              <div className="profile-field">
                <label>Member Since</label>
                <span>{profile.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}</span>
              </div>
            </div>
          </div>
        )}

        {!loading && !profile && !error && (
          <div className="alert alert-error">No profile data found for user ID: {user?.userId}</div>
        )}
      </main>
    </div>
  );
}

export default Profile;
