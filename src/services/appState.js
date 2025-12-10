const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';

export class AppState {
  constructor() {
    this.users = this.loadUsers();
    this.events = this.loadEvents();
    this.currentUser = this.loadCurrentUser();
  }

  loadUsers() {
    return JSON.parse(localStorage.getItem('alumni_users')) || [
      {
        id: 1,
        role: 'admin',
        name: 'Admin User',
        email: 'admin@university.edu',
        password: 'admin123',
        profile: {},
        registeredEvents: [],
        savedAlumni: [],
        mentorshipRequests: [],
        avatar: 'AU'
      },
      {
        id: 2,
        role: 'alumni',
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        password: 'password123',
        profile: {
          biography: "Full-stack developer with 8 years of experience building scalable web applications.",
          skills: "JavaScript, React, Node.js, Python, AWS, Docker",
          careerInfo: "Senior Software Engineer at Google",
          mentorshipAvailable: true,
          graduationYear: '2015',
          location: 'San Francisco, CA',
          linkedIn: 'https://linkedin.com/in/sarahjohnson',
          company: 'Google'
        },
        registeredEvents: [],
        savedAlumni: [],
        mentorshipRequests: [],
        avatar: 'SJ'
      }
    ];
  }

  loadEvents() {
    return JSON.parse(localStorage.getItem('alumni_events')) || [
      {
        id: 1,
        title: "Annual Alumni Networking Gala 2024",
        date: "2024-10-15",
        time: "18:00",
        description: "Join us for an evening of networking and reconnection.",
        location: "Grand Ballroom, University Campus",
        category: "Networking",
        capacity: 200,
        registeredUsers: [],
        featured: true
      }
    ];
  }

  loadCurrentUser() {
    return JSON.parse(localStorage.getItem('alumni_current_user')) || null;
  }

  saveUsers() {
    localStorage.setItem('alumni_users', JSON.stringify(this.users));
  }

  saveEvents() {
    localStorage.setItem('alumni_events', JSON.stringify(this.events));
  }

  saveCurrentUser() {
    localStorage.setItem('alumni_current_user', JSON.stringify(this.currentUser));
  }

  async login(email, password) {
    // Try API first
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (res.ok) {
        const user = await res.json();
        this.currentUser = user;
        this.saveCurrentUser();
        return user;
      }
    } catch (e) {
      // network error -> fallback
      console.warn('API login failed, falling back to local users', e);
    }

    const user = this.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.currentUser = user;
      this.saveCurrentUser();
      return user;
    }
    return null;
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('alumni_current_user');
  }

  async register(userData) {
    // Try API register first
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      if (res.ok) {
        const newUser = await res.json();
        this.currentUser = newUser;
        this.saveCurrentUser();
        return newUser;
      }
      const error = await res.json().catch(() => ({}));
      throw new Error(error.message || 'Register failed');
    } catch (e) {
      // fallback to local
      console.warn('API register failed, falling back to local store', e);
    }

    const existingUser = this.users.find(u => u.email === userData.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const newUser = {
      id: Date.now(),
      ...userData,
      registeredEvents: [],
      savedAlumni: [],
      mentorshipRequests: [],
      avatar: this.generateAvatar(userData.name)
    };

    this.users.push(newUser);
    this.saveUsers();
    return newUser;
  }

  generateAvatar(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  getAlumni(filters = {}) {
    // Try API asynchronously but return local data immediately for sync UI
    try {
      const params = new URLSearchParams();
      if (filters.search) params.set('search', filters.search);
      if (filters.graduationYear) params.set('graduationYear', filters.graduationYear);
      fetch(`${API_BASE}/alumni?${params.toString()}`)
        .then(res => (res.ok ? res.json() : null))
        .then(data => {
          if (Array.isArray(data) && data.length) {
            // merge/replace alumni entries in local cache without removing non-alumni
            const nonAlumni = this.users.filter(u => u.role !== 'alumni');
            const mapped = data.map(d => ({ id: d._id || d.id || Date.now() + Math.random(), ...d }));
            this.users = [...nonAlumni, ...mapped];
          }
        })
        .catch(e => console.warn('API getAlumni failed (async)', e));
    } catch (e) {
      console.warn('API getAlumni failed (sync)', e);
    }

    let alumni = this.users.filter(user => user.role === 'alumni');

    if (filters.graduationYear) {
      alumni = alumni.filter(user => user.profile.graduationYear === filters.graduationYear);
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      alumni = alumni.filter(user => user.name.toLowerCase().includes(searchTerm) || (user.profile.biography && user.profile.biography.toLowerCase().includes(searchTerm)));
    }

    return alumni;
  }

  getUserById(id) {
    if (!id) return null;
    // Fire off background request to refresh cache
    try {
      fetch(`${API_BASE}/users/${id}`)
        .then(r => (r.ok ? r.json() : null))
        .then(data => {
          if (data) {
            // merge user into local cache
            const idx = this.users.findIndex(u => String(u.id) === String(data._id || data.id));
            const mapped = { id: data._id || data.id, ...data };
            if (idx === -1) this.users.push(mapped);
            else this.users[idx] = mapped;
          }
        })
        .catch(() => {});
    } catch (e) {}

    return this.users.find(u => String(u.id) === String(id)) || null;
  }

  registerForEvent(eventId, userId) {
    // This is a fire-and-forget call to the API.
    // For a more robust implementation, you might want to handle the response.
    fetch(`${API_BASE}/events/${eventId}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    }).catch(e => {
      console.warn('API registerForEvent failed, falling back to local store', e);
      // Fallback to local storage only if API fails
      const event = this.events.find(e => e.id === eventId);
      const user = this.users.find(u => u.id === userId);

      if (event && user && !event.registeredUsers.includes(userId)) {
        event.registeredUsers = [...(event.registeredUsers || []), userId];
        user.registeredEvents = [...(user.registeredEvents || []), eventId];
        this.saveEvents();
        this.saveUsers();
        if (this.currentUser && this.currentUser.id === userId) {
          this.currentUser = user;
          this.saveCurrentUser();
        }
      }
    });

    // Optimistically update the local state immediately
    const event = this.events.find(e => e.id === eventId);
    const user = this.users.find(u => u.id === userId);
    if (event && user && !event.registeredUsers.includes(userId)) {
      event.registeredUsers.push(userId);
      user.registeredEvents.push(eventId);
      this.saveEvents();
      this.saveUsers();
      if (this.currentUser && this.currentUser.id === userId) {
        this.currentUser = { ...user }; // Create a new object to ensure state updates
        this.saveCurrentUser();
      }
      return true;
    }
    return false;
  }

  unregisterForEvent(eventId, userId) {
    const event = this.events.find(e => e.id === eventId);
    const user = this.users.find(u => u.id === userId);

    if (event && user) {
      event.registeredUsers = (event.registeredUsers || []).filter(id => String(id) !== String(userId));
      user.registeredEvents = (user.registeredEvents || []).filter(eid => String(eid) !== String(eventId));
      this.saveEvents();
      this.saveUsers();
      if (this.currentUser && String(this.currentUser.id) === String(userId)) {
        this.currentUser = user;
        this.saveCurrentUser();
      }
      return true;
    }
    return false;
  }

  toggleSaveAlumnus(userId, alumnusId) {
    const user = this.users.find(u => u.id === userId);
    if (!user) return false;

    user.savedAlumni = user.savedAlumni || [];
    const idx = user.savedAlumni.indexOf(alumnusId);
    
    if (idx === -1) {
      user.savedAlumni.push(alumnusId);
    } else {
      user.savedAlumni.splice(idx, 1);
    }
    
    this.saveUsers();
    if (this.currentUser && String(this.currentUser.id) === String(userId)) {
      this.currentUser = user;
      this.saveCurrentUser();
    }
    return true;
  }
}

export const appState = new AppState();