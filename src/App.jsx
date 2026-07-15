function App() {
  const itSkills = [
    "Technical Support (Level 1 & 2)", "Windows/macOS & Linux Support", 
    "Microsoft 365 & Active Directory", "Network Troubleshooting (LAN/WAN)", 
    "Microtik Configuration", "Jira & ServiceNow", 
    "Remote Desktop & VPN", "Hardware Installation & Repair", "Cybersecurity Best Practices"
  ];

  const devSkills = [
    "HTML5 & CSS3", "JavaScript (ES6+)", "React.js", "Angular", 
    "Python (Django & Django REST Framework)", "PostgreSQL", "MySQL", "SQLite", 
    "JWT Authentication & API Security", "Git & GitHub", "Docker & Linux Server Management","Netlify","vercel"
  ];

  const workExperience = [
    {
      role: "IT Support Technician",
      company: "Technology House Kenya Ltd - Village Market",
      period: "06/2013 – Present",
      tasks: [
        "Provide Tier 1 and Tier 2 technical support.",
        "Troubleshoot complex hardware, software, and network issues.",
        "Configure and maintain desktops, laptops, printers, and mobile devices.",
        "Administer user accounts, passwords, and permissions via Active Directory.",
        "Configure and manage Microtik network architecture.",
        "Manage email systems and network support for organizations including Wildlifesafari, Bubanks, Flora Delight Kenya Ltd, and Universal Insurance Brokers."
      ]
    },
    {
      role: "IT Technician",
      company: "Read Technologies Ltd - Mombasa Road",
      period: "05/2011 – 04/2013",
      tasks: [
        "Responded to an average of 20 support tickets daily, maintaining an 80% resolution rate.",
        "Supported Windows 10 deployments and software rollouts across the organization.",
        "Managed day-to-day work involving Networking, Operating Systems, Computer Security, and Help Desk Support."
      ]
    }
  ];

  return (
    <div className="profile-container">
      {/* HEADER */}
      <header className="profile-header">
        <div className="header-badge">Personal Profile</div>
        <h1>Kimonyi Moses Mutuku</h1>
        <h2>IT Support Specialist & Full-Stack Developer</h2>
        
        <div className="contact-info">
          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <span>Nairobi, Kenya</span>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <a href="tel:0710165356">+254710165356</a>
          </div>
          <div className="contact-item">
            <span className="contact-icon">✉️</span>
            <a href="mailto:mutukukavulu2000@gmail.com">mutukukavulu2000@gmail.com</a>
          </div>
        </div>

        <p className="summary-text">
          Highly analytical and detail-oriented Full-Stack Software Developer with a strong foundation built on over 10 years of experience in IT systems 
          administration, network infrastructure, and technical support.
          Recently certified in Full-Stack Web Development, offering robust skills in modern frontend frameworks, backend API design, and database management. 
          Adept at bridging the gap between infrastructure and application layers to design, build, and deploy secure, scalable, and user-centric web applications.
        </p>
      </header>

      {/* SKILLS */}
      <section className="profile-section">
        <h3>Skills & Expertise</h3>
        <div className="skills-grid">
          {/* IT Infrastructure Card */}
          <div className="skills-card">
            <div className="skills-card-header">
              <span className="skills-card-icon"></span>
              <h4 className="skills-group-title">IT & Systems Administration</h4>
            </div>
            <p className="skills-card-desc">Over 10 years of experience managing core infrastructure, operating systems, and user operations.</p>
            <div className="skills-list">
              {itSkills.map((skill, i) => (
                <span key={i} className="skill-tag skill-it">{skill}</span>
              ))}
            </div>
          </div>

          {/* Software Development Card */}
          <div className="skills-card">
            <div className="skills-card-header">
              <span className="skills-card-icon"></span>
              <h4 className="skills-group-title">Full-Stack Engineering</h4>
            </div>
            <p className="skills-card-desc">Equipped with modern development methodologies, full-stack frameworks, and database architecture.</p>
            <div className="skills-list">
              {devSkills.map((skill, i) => (
                <span key={i} className="skill-tag skill-dev">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WORK EXPERIENCE */}
      <section className="profile-section">
        <h3>Professional Experience</h3>
        <div className="grid-two-col">
          {workExperience.map((job, index) => (
            <div key={index} className="card">
              <div className="card-header">
                <h4>{job.role}</h4>
                <span className="date-badge">{job.period}</span>
              </div>
              <div className="subtitle">{job.company}</div>
              <ul className="card-list">
                {job.tasks.map((task, i) => (
                  <li key={i}>{task}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="profile-section">
        <h3>Education & Certification</h3>
        <div className="grid-two-col">
          <div className="card">
            <div className="card-header">
              <h4>Bachelor of Business Computing</h4>
              <span className="date-badge">2007 - 2011</span>
            </div>
            <div className="subtitle">Kampala International University, Uganda[cite: 1]</div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Graduated with Second Class Honours, Upper Division.
            </p>
          </div>

          <div className="card">
            <div className="card-header">
              <h4>Full Stack Software Development</h4>
              <span className="date-badge">12/2024 – 07/2025</span>
            </div>
            <div className="subtitle">Ujuzi Fursa Africa College[cite: 1]</div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Comprehensive certification program focusing on frontend integration, server security, and building RESTful backend systems.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER EXTRA */}
      <footer className="footer-info">
        <div>
          <h4>Hobbies</h4>
          <p>Reading • Hiking • Travelling</p>
        </div>
        <div>
          <h4>Languages</h4>
          <p>English (Fluent) • Kiswahili (Fluent)</p>
        </div>
      </footer>
    </div>
  );
}

export default App;