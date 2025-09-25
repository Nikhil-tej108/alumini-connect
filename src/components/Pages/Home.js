import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card, { CardBody } from '../Common/Card';
import Button from '../Common/Button';
import { appState } from '../../services/appState';

const Home = ({ currentUser, onShowLogin }) => {
  const navigate = useNavigate();
  const alumni = appState.getAlumni();
  const totalEvents = appState.events.length;
  const upcomingEvents = appState.events.filter(e => new Date(e.date) > new Date()).length;

  const handleCTAClick = () => {
    if (currentUser) {
      navigate('/directory');
    } else {
      onShowLogin();
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Connect. Learn. Grow.</h1>
          <p>Join our thriving community of alumni and students. Build meaningful connections, find mentors, and advance your career.</p>
          <Button size="large" onClick={handleCTAClick}>
            {currentUser ? 'Explore Directory' : 'Join Our Community'}
          </Button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-card">
          <div className="stat-number">{alumni.length}</div>
          <div className="stat-label">Alumni Members</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{upcomingEvents}</div>
          <div className="stat-label">Upcoming Events</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{alumni.filter(a => a.profile.mentorshipAvailable).length}</div>
          <div className="stat-label">Available Mentors</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">50+</div>
          <div className="stat-label">Companies Represented</div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-auto-fit" style={{ marginBottom: 'var(--space-12)' }}>
        <Card>
          <CardBody>
            <h3 style={{ marginTop: 0, color: 'var(--primary-600)' }}>🤝 Networking</h3>
            <p>Connect with alumni across industries and build your professional network.</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <h3 style={{ marginTop: 0, color: 'var(--primary-600)' }}>👨‍🏫 Mentorship</h3>
            <p>Find experienced mentors or offer guidance to students and recent graduates.</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <h3 style={{ marginTop: 0, color: 'var(--primary-600)' }}>📅 Events</h3>
            <p>Attend exclusive alumni events, workshops, and networking sessions.</p>
          </CardBody>
        </Card>
      </section>

      {/* Featured Alumni */}
      <section style={{ marginBottom: 'var(--space-12)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>Featured Alumni</h2>
        <div className="grid grid-auto-fit">
          {alumni.slice(0, 3).map(alumnus => (
            <Card key={alumnus.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/alumni/${alumnus.id}`)}>
              <CardBody>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                  <div className="user-avatar">{alumnus.avatar}</div>
                  <div>
                    <h4 style={{ margin: 0 }}>{alumnus.name}</h4>
                    <p style={{ margin: 0, color: 'var(--neutral-600)', fontSize: 'var(--text-sm)' }}>
                      {alumnus.profile.careerInfo || 'Alumni'}
                    </p>
                  </div>
                </div>
                <p style={{ color: 'var(--neutral-600)', fontSize: 'var(--text-sm)' }}>
                  {(alumnus.profile.biography || '').substring(0, 120)}...
                </p>
                {alumnus.profile.mentorshipAvailable && (
                  <span className="badge badge-success">Available for Mentorship</span>
                )}
              </CardBody>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;