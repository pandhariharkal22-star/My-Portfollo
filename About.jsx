import React from 'react'
import './About.css'
import Footer from './Footer'

function About() {
  return (
    <div className="about-page">
      <div className="about-container">

        <div className="section">
          <h3 className="section-title">PROFESSIONAL SUMMARY</h3>
          <p>
            Motivated and detail-oriented <span className="highlight">fresher React Developer</span> with a solid foundation in
            <span className="highlight"> HTML, CSS, Bootstrap, JavaScript, and React JS</span>.
            Proficient in building component-based UIs, managing state with <span className="highlight">useState</span>,
            handling side effects with <span className="highlight">useEffect</span>, and consuming REST APIs using Axios & Fetch API.
            Passionate about crafting responsive, user-friendly web applications and eager to grow in a dynamic team environment.
          </p>
        </div>


        <div className="section">
          <h3 className="section-title">SKILLS</h3>
          <div className="skills">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React JS</span>
            <span>Bootstrap</span>
            <span>Git & GitHub</span>
          </div>
        </div>

        {/* PROJECTS */}
        <div className="section">
          <h3 className="section-title">PROJECTS</h3>

          <div className="project-card">
            <h4>PROJECT 01</h4>
            <h2>Responsive Portfolio Website</h2>

            <div className="tags">
              <span>HTML5</span>
              <span>CSS3</span>
              <span>Bootstrap</span>
            </div>

            <p>
              Designed and developed a fully responsive personal portfolio website using modern UI/UX practices.
            </p>
          </div>

          <div className="project-card">
            <h4>PROJECT 02</h4>
            <h2>React Todo App</h2>

            <div className="tags">
              <span>React JS</span>
              <span>useState</span>
              <span>Component Design</span>
            </div>

            <p>
              Built a task management app with add/delete features and real-time updates using React hooks.
            </p>
          </div>

        </div>


        <div className="section">
          <h3 className="section-title">EDUCATION</h3>
          <div className="education-card">
            <h2>Bachelor of Computer Science</h2>
            <p>Shivaji College, Parbhani</p>
            <span>2022 - 2025</span>
          </div>
        </div>


        <div className="section">
          <h3 className="section-title">CONTACT</h3>
          <div className="contact">
            <p className="icon"> pandhari@email.com</p>
            <p className="icon"> +91 9876543210</p>
            <p className="icon"> Pune, India</p>


          </div>
        </div>

      </div> {/* Close about-container */}

      <Footer />
    </div>
  )
}

export default About