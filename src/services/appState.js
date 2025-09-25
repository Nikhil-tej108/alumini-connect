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

  login(email, password) {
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

  register(userData) {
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
    let alumni = this.users.filter(user => user.role === 'alumni');

    if (filters.graduationYear) {
      alumni = alumni.filter(user => 
        user.profile.graduationYear === filters.graduationYear
      );
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      alumni = alumni.filter(user => 
        user.name.toLowerCase().includes(searchTerm) ||
        (user.profile.biography && user.profile.biography.toLowerCase().includes(searchTerm))
      );
    }

    return alumni;
  }

  registerForEvent(eventId, userId) {
    const event = this.events.find(e => e.id === eventId);
    const user = this.users.find(u => u.id === userId);

    if (event && user && !event.registeredUsers.includes(userId)) {
      event.registeredUsers.push(userId);
      user.registeredEvents.push(eventId);
      this.saveEvents();
      this.saveUsers();
      return true;
    }
    return false;
  }
}

export const appState = new AppState();