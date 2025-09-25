import React, { useState, useEffect } from 'react';
import './Events.css';

function Events({ currentUser }) {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = () => {
    const savedEvents = JSON.parse(localStorage.getItem('alumni_events'));
    const defaultEvents = [
      {
        id: 1,
        title: "Annual Alumni Networking Gala 2024",
        date: "2024-10-15",
        time: "18:00",
        description: "Join us for an evening of networking, celebration, and reconnection with fellow alumni. Featuring keynote speakers, award ceremonies, and career networking opportunities.",
        location: "Grand Ballroom, University Campus",
        category: "Networking",
        capacity: 200,
        registeredUsers: [],
        featured: true
      },
      {
        id: 2,
        title: "Tech Talk: The Future of AI in Healthcare",
        date: "2024-09-25",
        time: "14:00",
        description: "An in-depth discussion on how artificial intelligence is revolutionizing healthcare, featuring industry experts and research presentations.",
        location: "Online Webinar",
        category: "Educational",
        capacity: 500,
        registeredUsers: [],
        featured: true
      },
      {
        id: 3,
        title: "Career Workshop: Resume & Interview Mastery",
        date: "2024-09-30",
        time: "10:00",
        description: "Comprehensive workshop covering resume optimization, interview strategies, and personal branding for students and recent graduates.",
        location: "Career Development Center",
        category: "Workshop",
        capacity: 50,
        registeredUsers: [],
        featured: false
      }
    ];
    
    setEvents(savedEvents || defaultEvents);
  };

  const saveEvents = (updatedEvents) => {
    localStorage.setItem('alumni_events', JSON.stringify(updatedEvents));
    setEvents(updatedEvents);
  };

  const registerForEvent = (eventId) => {
    if (!currentUser) {
      alert('Please log in to register for events.');
      return;
    }

    const updatedEvents = events.map(event => {
      if (event.id === eventId) {
        if (event.registeredUsers.includes(currentUser.id)) {
          alert('You are already registered for this event.');
          return event;
        }
        
        if (event.registeredUsers.length >= event.capacity) {
          alert('This event is at full capacity.');
          return event;
        }

        return {
          ...event,
          registeredUsers: [...event.registeredUsers, currentUser.id]
        };
      }
      return event;
    });

    saveEvents(updatedEvents);
    alert('Successfully registered for the event!');
  };

  const unregisterFromEvent = (eventId) => {
    const updatedEvents = events.map(event => {
      if (event.id === eventId) {
        return {
          ...event,
          registeredUsers: event.registeredUsers.filter(userId => userId !== currentUser.id)
        };
      }
      return event;
    });

    saveEvents(updatedEvents);
    alert('Successfully unregistered from the event.');
  };

  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(event => event.category.toLowerCase() === filter);

  const featuredEvents = events.filter(event => event.featured);
  const upcomingEvents = events.filter(event => new Date(event.date) >= new Date());

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="events-container">
      <div className="events-header">
        <h1>Alumni Events</h1>
        <p>Connect, learn, and grow with our community through various events and activities</p>
      </div>

      {/* Featured Events */}
      {featuredEvents.length > 0 && (
        <section className="featured-events">
          <h2>Featured Events</h2>
          <div className="featured-events-grid">
            {featuredEvents.map(event => (
              <div key={event.id} className="featured-event-card">
                <div className="featured-badge">Featured</div>
                <h3>{event.title}</h3>
                <div className="event-meta">
                  <span className="event-date">📅 {formatDate(event.date)}</span>
                  <span className="event-time">⏰ {event.time}</span>
                  <span className="event-location">📍 {event.location}</span>
                </div>
                <p className="event-description">{event.description}</p>
                <div className="event-stats">
                  <span>{event.registeredUsers.length} / {event.capacity} registered</span>
                  <span className="event-category">{event.category}</span>
                </div>
                {currentUser ? (
                  event.registeredUsers.includes(currentUser.id) ? (
                    <button 
                      className="btn btn-secondary"
                      onClick={() => unregisterFromEvent(event.id)}
                    >
                      Unregister
                    </button>
                  ) : (
                    <button 
                      className="btn btn-primary"
                      onClick={() => registerForEvent(event.id)}
                      disabled={event.registeredUsers.length >= event.capacity}
                    >
                      {event.registeredUsers.length >= event.capacity ? 'Full' : 'Register'}
                    </button>
                  )
                ) : (
                  <button className="btn btn-primary" disabled>
                    Login to Register
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Event Filters */}
      <div className="events-filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Events
        </button>
        <button 
          className={`filter-btn ${filter === 'networking' ? 'active' : ''}`}
          onClick={() => setFilter('networking')}
        >
          Networking
        </button>
        <button 
          className={`filter-btn ${filter === 'educational' ? 'active' : ''}`}
          onClick={() => setFilter('educational')}
        >
          Educational
        </button>
        <button 
          className={`filter-btn ${filter === 'workshop' ? 'active' : ''}`}
          onClick={() => setFilter('workshop')}
        >
          Workshops
        </button>
      </div>

      {/* Events Grid */}
      <div className="events-grid">
        {filteredEvents.map(event => (
          <div key={event.id} className="event-card">
            {event.featured && <div className="event-badge">Featured</div>}
            <h3>{event.title}</h3>
            <div className="event-meta">
              <span className="event-date">📅 {formatDate(event.date)}</span>
              <span className="event-time">⏰ {event.time}</span>
              <span className="event-location">📍 {event.location}</span>
            </div>
            <p className="event-description">{event.description}</p>
            <div className="event-stats">
              <span>{event.registeredUsers.length} / {event.capacity} registered</span>
              <span className="event-category">{event.category}</span>
            </div>
            {currentUser ? (
              event.registeredUsers.includes(currentUser.id) ? (
                <button 
                  className="btn btn-outline"
                  onClick={() => unregisterFromEvent(event.id)}
                >
                  Unregister
                </button>
              ) : (
                <button 
                  className="btn btn-primary"
                  onClick={() => registerForEvent(event.id)}
                  disabled={event.registeredUsers.length >= event.capacity}
                >
                  {event.registeredUsers.length >= event.capacity ? 'Full' : 'Register Now'}
                </button>
              )
            ) : (
              <button className="btn btn-primary" disabled>
                Login to Register
              </button>
            )}
          </div>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="no-events">
          <p>No events found for the selected category.</p>
        </div>
      )}
    </div>
  );
}

export default Events;