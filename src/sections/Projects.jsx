export default function Projects() {
  const projects = [
    {
      title: "Hotel Management System",
      year: "2024 – Hackathon Project",
      description: [
        "Designed and developed a website as part of a national-level hackathon.",
        "Used HTML, JavaScript, and MySQL to build functional modules.",
        "Focused on real-world hotel management workflows."
      ],
      tech: ["HTML", "CSS", "JavaScript", "MySQL"]
    },
    {
      title: "Programming Tutorial Website",
      year: "2024 – Final Year Project",
      description: [
        "Educational website for learning programming languages.",
        "Provides theory and examples for students.",
        "Frontend built with HTML & CSS, backend with PHP and database."
      ],
      tech: ["HTML", "CSS", "PHP", "MySQL"]
    },
    {
      title: "Bus Booking System",
      year: "2024 Project",
      description: [
        "Web application for booking bus seats on different routes.",
        "Displays bus timings, seat availability, and booking receipt.",
        "Database-connected application using PHP and MySQL."
      ],
      tech: ["HTML", "CSS", "PHP", "MySQL"]
    },
    {
      title: "Online Shopping Mall",
      year: "2025 – Final Year Project",
      description: [
        "Online mall containing 15+ shops with individual pages.",
        "Attractive UI with product listings and shopping features.",
        "Each shop connected to database using PHP and MySQL."
      ],
      tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"]
    }
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card custom-card" key={index}>
            
           
           

            <div className="project-content">
              <h3>{project.title}</h3>
              <p className="project-year">{project.year}</p>

              <ul className="project-desc">
                {project.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

              <div className="tech-stack">
                {project.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}