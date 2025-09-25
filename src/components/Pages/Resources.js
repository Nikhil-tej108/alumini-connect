import React from 'react';
import './Resources.css';

function Resources() {
  const resourceCategories = [
    {
      icon: '📄',
      title: 'Career Guides',
      description: 'Comprehensive guides on resume writing, interview preparation, and career development.',
      links: [
        { text: 'Resume Writing Best Practices', url: 'https://www.indeed.com/career-advice/resume-samples' },
        { text: 'Interview Preparation Guide', url: 'https://www.themuse.com/advice/interview-questions-and-answers' },
        { text: 'Networking Strategies', url: 'https://www.linkedin.com/pulse/networking-tips-linkedin' },
        { text: 'Salary Negotiation Tips', url: 'https://www.glassdoor.com/blog/guide/salary-negotiation-tips/' }
      ]
    },
    {
      icon: '💼',
      title: 'Industry Insights',
      description: 'Stay updated with industry trends and market insights from our alumni network.',
      links: [
        { text: 'Tech Industry Report 2024', url: 'https://www.statista.com/topics/871/technology/' },
        { text: 'Healthcare Career Paths', url: 'https://www.healthcareers.nhs.uk/explore-roles' },
        { text: 'Finance & Banking Trends', url: 'https://www.investopedia.com/finance-industry-overview-5214947' },
        { text: 'Startup Ecosystem Guide', url: 'https://www.ycombinator.com/library/4A-how-to-start-a-startup' }
      ]
    },
    {
      icon: '🛠️',
      title: 'Tools & Templates',
      description: 'Downloadable templates and tools to accelerate your job search and career growth.',
      links: [
        { text: 'Resume Templates', url: 'https://www.canva.com/resumes/templates/' },
        { text: 'Cover Letter Templates', url: 'https://novoresume.com/cover-letter-templates' },
        { text: 'Portfolio Examples', url: 'https://www.behance.net/search/projects?field=UI%2FUX' },
        { text: 'Goal Setting Worksheets', url: 'https://www.mindtools.com/pages/article/newHTE_90.htm' }
      ]
    },
    {
      icon: '🎓',
      title: 'Learning Resources',
      description: 'Continuous learning opportunities and skill development resources.',
      links: [
        { text: 'Online Course Recommendations', url: 'https://www.coursera.org/' },
        { text: 'Certification Programs', url: 'https://www.udemy.com/courses/certified/' },
        { text: 'Skill Assessment Tools', url: 'https://www.skillsyouneed.com/' },
        { text: 'Learning Pathways', url: 'https://www.edx.org/learn/learning-pathways' }
      ]
    }
  ];

  const openLink = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="resources-container">
      <div className="resources-header">
        <h1>Alumni Resources</h1>
        <p>Access valuable tools, guides, and opportunities to support your career journey</p>
      </div>

      <div className="resources-grid">
        {resourceCategories.map((category, index) => (
          <div key={index} className="resource-card">
            <div className="resource-card-body">
              <h3 className="resource-card-title">
                <span className="resource-icon">{category.icon}</span>
                {category.title}
              </h3>
              <p className="resource-description">{category.description}</p>
              <ul className="resource-links">
                {category.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <button 
                      className="resource-link"
                      onClick={() => openLink(link.url)}
                    >
                      {link.text}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="featured-resource">
        <div className="featured-resource-body">
          <h3 className="featured-title">🌟 Featured Resource</h3>
          <h2 className="featured-heading">Career Development Masterclass</h2>
          <p className="featured-description">
            A comprehensive 6-week program covering everything from personal branding to advanced networking strategies. 
            Led by industry experts and successful alumni.
          </p>
          <button 
            className="btn btn-primary btn-lg"
            onClick={() => openLink('https://www.coursera.org/learn/career-success')}
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}

export default Resources;