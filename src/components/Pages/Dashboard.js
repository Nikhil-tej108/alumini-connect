import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { appState } from '../../services/appState';
import './Dashboard.css';

function Dashboard({ currentUser, onShowLogin }) {
  const navigate = useNavigate();
  const [registered, setRegistered] = useState([]);
  const [savedAlumni, setSavedAlumni] = useState([]);

  // Authentication effect
  useEffect(() => {
    if (!currentUser) {
      onShowLogin();
      navigate('/');
    }
  }, [currentUser, onShowLogin, navigate]);

  // Data loading effect
  useEffect(() => {
    if (!currentUser) return;

    // Load initial data
    const registeredEvents = appState.events.filter(event => 
      (event.registeredUsers || []).includes(currentUser.id)
    );
    setRegistered(registeredEvents);

    // Load saved alumni
    if (currentUser.savedAlumni && Array.isArray(currentUser.savedAlumni)) {
      const alumniProfiles = currentUser.savedAlumni
        .map(id => {
          const user = appState.users.find(u => String(u.id) === String(id));
          return user || null;
        })
        .filter(Boolean);
      setSavedAlumni(alumniProfiles);
    } else {
      setSavedAlumni([]);
    }

    // Listen for appState updates
    const onStateUpdate = () => {
      setRegistered(appState.events.filter(event => 
        (event.registeredUsers || []).includes(currentUser.id)
      ));
      setSavedAlumni((currentUser.savedAlumni || [])
        .map(id => appState.getUserById(id))
        .filter(Boolean));
    };

    window.addEventListener('appState:updated', onStateUpdate);
    return () => window.removeEventListener('appState:updated', onStateUpdate);
  }, [currentUser, onShowLogin, navigate]);

  if (!currentUser) {
    return null;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {currentUser.name}!</h1>
        <p>Manage your events, connections, and profile</p>
      </div>

      <div className="dashboard-grid">
        {/* Profile Section */}
        <section className="dashboard-section">
          <h2>Your Profile</h2>
          <div className="profile-card">
            <div className="profile-header">
              <div className="avatar">{currentUser.avatar}</div>
              <div className="profile-info">
                <h3>{currentUser.name}</h3>
                <p>{currentUser.email}</p>
                {currentUser.profile?.graduationYear && (
                  <p>Class of {currentUser.profile.graduationYear}</p>
                )}
              </div>
            </div>
            {currentUser.profile?.biography && (
              <p className="profile-bio">{currentUser.profile.biography}</p>
            )}
            {currentUser.profile?.skills && (
              <div className="profile-skills">
                <strong>Skills:</strong> {currentUser.profile.skills}
              </div>
            )}
          </div>
        </section>

        {/* Registered Events Section */}
        <section className="dashboard-section">
          <h2>Your Events</h2>
          {registered.length > 0 ? (
            <div className="events-list">
              {registered.map(event => (
                <div key={event.id} className="event-item">
                  <h3>{event.title}</h3>
                  <p className="event-date">📅 {event.date} at {event.time}</p>
                  <p className="event-location">📍 {event.location}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">
              You haven't registered for any events yet. 
              <br />
              <a href="/events">Browse Events</a>
            </p>
          )}
        </section>

        {/* Saved Alumni Section */}
        <section className="dashboard-section">
          <h2>Saved Alumni</h2>
          {savedAlumni && savedAlumni.length > 0 ? (
            <div className="alumni-list">
              {savedAlumni.map(alumnus => (
                <div key={alumnus.id} className="alumnus-item">
                  <div className="avatar">{alumnus.avatar}</div>
                  <div className="alumnus-info">
                    <h3>{alumnus.name}</h3>
                    {alumnus.profile?.careerInfo && (
                      <p>{alumnus.profile.careerInfo}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">
              You haven't saved any alumni profiles yet.
              <br />
              <a href="/directory">Browse Directory</a>
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;