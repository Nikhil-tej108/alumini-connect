const express = require('express');
const router = express.Router();
const Alumni = require('../models/Alumni');

// Register
router.post('/auth/register', async (req, res) => {
  try {
    const { email, name, password, role = 'alumni', profile = {} } = req.body;
    const existing = await Alumni.findOne({ email });
    if (existing) return res.status(400).json({ message: 'User with this email already exists' });

    const user = new Alumni({ email, name, password, role, profile, avatar: (req.body.avatar || '') });
    await user.save();
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Alumni.findOne({ email, password });
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// Get alumni list (supports ?search= & ?graduationYear=)
router.get('/alumni', async (req, res) => {
  try {
    const { search, graduationYear } = req.query;
    const filter = { role: 'alumni' };
    if (graduationYear) filter['profile.graduationYear'] = graduationYear;
    if (search) {
      const regex = new RegExp(search, 'i');
      filter['$or'] = [{ name: regex }, { 'profile.biography': regex }];
    }
    const list = await Alumni.find(filter).lean();
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// Get user by id
router.get('/users/:id', async (req, res) => {
  try {
    const user = await Alumni.findById(req.params.id).lean();
    if (!user) return res.status(404).json({});
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// Register for an event
router.post('/events/:eventId/register', async (req, res) => {
  try {
    const { userId } = req.body;
    const eventId = Number(req.params.eventId);
    const user = await Alumni.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.registeredEvents = Array.from(new Set([...(user.registeredEvents || []), eventId]));
    await user.save();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
