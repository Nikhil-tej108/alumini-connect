const mongoose = require('mongoose');
const { Schema } = mongoose;

const ProfileSchema = new Schema(
  {
    biography: String,
    skills: String,
    careerInfo: String,
    mentorshipAvailable: Boolean,
    graduationYear: String,
    location: String,
    linkedIn: String,
    company: String
  },
  { _id: false }
);

const AlumniSchema = new Schema(
  {
    role: { type: String, default: 'alumni' },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profile: { type: ProfileSchema, default: {} },
    registeredEvents: { type: [Number], default: [] },
    savedAlumni: { type: [Schema.Types.Mixed], default: [] },
    mentorshipRequests: { type: [Schema.Types.Mixed], default: [] },
    avatar: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Alumni', AlumniSchema);
