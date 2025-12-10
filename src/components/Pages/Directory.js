import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card, { CardBody } from '../Common/Card';
import { appState } from '../../services/appState';
import { debounce } from '../../services/utils';

const Directory = () => {
  const [filters, setFilters] = useState({
    search: '',
    graduationYear: '',
    company: '',
    skills: '',
    mentorship: ''
  });
  const [alumni, setAlumni] = useState([]);
  const navigate = useNavigate();

  const updateAlumni = debounce(() => {
    const filteredAlumni = appState.getAlumni(filters);
    setAlumni(filteredAlumni);
  }, 300);

  useEffect(() => {
    updateAlumni();
  }, [filters, updateAlumni]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleViewProfile = (id) => {
    navigate(`/profile/${id}`);
  };

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1>Alumni Directory</h1>
        <p style={{ color: 'var(--neutral-600)' }}>Connect with alumni from various industries and graduation years.</p>
      </div>

      {/* Search and Filters */}
      <div className="filters">
        <div className="search-container">
          <input
            type="text"
            className="form-input search-input"
            placeholder="Search by name, skills, or company..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>

        <div className="filter-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="filter-year">Graduation Year</label>
            <select
              id="filter-year"
              className="form-input"
              value={filters.graduationYear}
              onChange={(e) => handleFilterChange('graduationYear', e.target.value)}
            >
              <option value="">All Years</option>
              {Array.from({ length: 14 }, (_, i) => 2023 - i).map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="filter-company">Company</label>
            <input
              type="text"
              id="filter-company"
              className="form-input"
              placeholder="Filter by company"
              value={filters.company}
              onChange={(e) => handleFilterChange('company', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="filter-skills">Skills</label>
            <input
              type="text"
              id="filter-skills"
              className="form-input"
              placeholder="e.g. JavaScript, Marketing"
              value={filters.skills}
              onChange={(e) => handleFilterChange('skills', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="filter-mentorship">Mentorship</label>
            <select
              id="filter-mentorship"
              className="form-input"
              value={filters.mentorship}
              onChange={(e) => handleFilterChange('mentorship', e.target.value)}
            >
              <option value="">All Alumni</option>
              <option value="true">Available for Mentorship</option>
              <option value="false">Not Available</option>
            </select>
          </div>
        </div>
      </div>

      {/* Alumni Grid */}
      <div className="grid grid-auto-fit">
        {alumni.map(alumnus => (
          <Card key={alumnus.id} style={{ cursor: 'pointer' }} onClick={() => handleViewProfile(alumnus.id)}>
            <CardBody>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                <div className="user-avatar">{alumnus.avatar}</div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0 }}>{alumnus.name}</h4>
                  <p style={{ margin: 0, color: 'var(--neutral-600)', fontSize: 'var(--text-sm)' }}>
                    {alumnus.profile.careerInfo || 'Alumni'}
                  </p>
                </div>
              </div>

              {alumnus.profile.location && (
                <p style={{ margin: '0 0 var(--space-2) 0', color: 'var(--neutral-600)', fontSize: 'var(--text-sm)' }}>
                  📍 {alumnus.profile.location}
                </p>
              )}

              {alumnus.profile.graduationYear && (
                <p style={{ margin: '0 0 var(--space-2) 0', color: 'var(--neutral-600)', fontSize: 'var(--text-sm)' }}>
                  🎓 Class of {alumnus.profile.graduationYear}
                </p>
              )}

              <p style={{ color: 'var(--neutral-600)', fontSize: 'var(--text-sm)', margin: 'var(--space-2) 0' }}>
                {(alumnus.profile.biography || 'No biography available.').substring(0, 100)}...
              </p>

              {alumnus.profile.skills && (
                <div style={{ margin: 'var(--space-3) 0' }}>
                  {alumnus.profile.skills.split(',').slice(0, 3).map(skill => (
                    <span key={skill} className="badge">{skill.trim()}</span>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-4)' }}>
                {alumnus.profile.mentorshipAvailable ? (
                  <span className="badge badge-success">Available for Mentorship</span>
                ) : (
                  <span></span>
                )}
                <button className="btn btn-primary btn-sm" onClick={(e) => { e.stopPropagation(); handleViewProfile(alumnus.id); }}>View Profile</button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Directory;