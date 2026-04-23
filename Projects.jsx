import React, { useState, useEffect } from 'react';
import AddProjectSidebar from './AddProjectSidebar';
import './Projects.css';

function Projects() {
  // 📦 Load projects from localStorage on first render (or use empty array)
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem('my_projects');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Failed to load projects from localStorage:', error);
      return [];
    }
  });

  // 🔲 Sidebar open/close state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // 💾 Save to localStorage every time projects change
  useEffect(() => {
    localStorage.setItem('my_projects', JSON.stringify(projects));
  }, [projects]);

  // Add new project — also write to localStorage immediately inside setter (bulletproof)
  const handleAddProject = (newProject) => {
    setProjects((prev) => {
      const updated = [...prev, newProject]; // Append to existing list
      localStorage.setItem('my_projects', JSON.stringify(updated)); // Save immediately
      return updated;
    });
  };

  return (
    <div className="projects-page">

      {/* Page Header */}
      <div className="projects-header">
        <h1>My Projects</h1>
        <a
          href="https://www.upwork.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hire-me-site-btn"
        >
          💼 Hire Me Site
        </a>
        <button
          className="add-project-btn"
          onClick={() => setIsSidebarOpen(true)}
        >
          ➕ Add Project
        </button>
      </div>

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <p className="no-projects">No projects yet. Click "Add Project" to get started!</p>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="card-img">
                {project.image ? (
                  <img src={project.image} alt={project.name} />
                ) : (
                  <div className="card-img-placeholder">🖼️</div>
                )}
              </div>
              <div className="card-info">
                <span className="card-category">{project.category}</span>
                <h3>{project.name}</h3>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sidebar (only shown when open) */}
      {isSidebarOpen && (
        <AddProjectSidebar
          onAdd={handleAddProject}
          onClose={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}

export default Projects;
