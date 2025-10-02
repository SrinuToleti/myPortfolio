import React from "react";

const projects = [
  {
    title: "NumGuess (React Native)",
    description: "A fun number guessing game built in React Native with interactive UI and state management.",
    technologies: ["React Native", "Expo", "JavaScript"],
    link: "https://github.com/yourusername/NumGuess"
  },
  {
    title: "Portfolio Website",
    description: "A modern responsive portfolio built with React and Tailwind CSS.",
    technologies: ["React", "Tailwind", "Framer Motion"],
    link: "#"
  }
];

function ProjectsSection() {
  return (
    <section id="projects" className="py-5 bg-dark text-white">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">Projects</h2>
        <div className="row g-4">
          {projects.map((project, i) => (
            <div key={i} className="col-md-6">
              <div className="card bg-secondary text-white h-100 shadow-lg">
                <div className="card-body">
                  <h4 className="card-title text-primary">{project.title}</h4>
                  <p className="card-text">{project.description}</p>
                  <div className="mb-3">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="badge bg-info me-2">{tech}</span>
                    ))}
                  </div>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                    View Project
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
