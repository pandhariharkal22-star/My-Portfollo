import React, { useState } from "react";
import "./Home.css";
import Footer from "./Footer";

function Home({ setNotifCount }) {
  const [showNotif, setShowNotif] = useState(false);

  const handleClick = () => {
    setShowNotif(true);

    // 🔥 count increase
    setNotifCount(prev => prev + 1);

    setTimeout(() => {
      setShowNotif(false);
    }, 3000);
  };
  return (

    <div>
      <div className="hero">


        <div className="hero-left">
          <h3>Hi, I am</h3>
          <h1>PANDHARI HARKAL</h1>
          <p>Front-end Developer / UI Designer</p>

          <div className="icons">
            <a href="https://github.com"> <i className="fab fa-github"></i></a>
            <a href="https://www.linkedin.com/in/pandhari-harkal-0223323a8/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3BtbPsmHq3SGOsqi%2FSnExN%2Fw%3D%3D"> <i className="fab fa-linkedin"></i></a>
            <a href="https://mail.google.com/"><i className="fas fa-envelope"></i></a>
          </div>

          <p>I build exceptional digital experiences that are fast, <br />
            accessible, and visually appealing. Let's create something <br />
            amazing together.</p>
          {showNotif && (
            <div className="notification success">
              Request sent successfully ✅
            </div>
          )}

          {/* Button */}
          <button className="hire-btn" onClick={handleClick}>
            <span className="typing-text">Hire Me</span>
          </button>
        </div>
        <div className="hero-right">
          <div className="img-container">
            <img src="./remeve.png" alt="Pandhari Profile" className="profile-img" />
          </div>
        </div>


      </div>
      <div className="ticker-wrap">
        <div className="ticker">
          <div className="ticker__item">REACT DEVELOPER</div>
          <div className="ticker__item">UI DESIGNER</div>
          <div className="ticker__item">FRONTEND ENGINEER</div>
          <div className="ticker__item">JAVASCRIPT EXPERT</div>
          <div className="ticker__item">REACT DEVELOPER</div>
          <div className="ticker__item">UI DESIGNER</div>
          <div className="ticker__item">FRONTEND ENGINEER</div>
          <div className="ticker__item">JAVASCRIPT EXPERT</div>
          <div className="ticker__item">REACT DEVELOPER</div>
          <div className="ticker__item">UI DESIGNER</div>
          <div className="ticker__item">FRONTEND ENGINEER</div>
          <div className="ticker__item">JAVASCRIPT EXPERT</div>
        </div>
      </div>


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


        <div className="section scroll-reveal">
          <h3 className="section-title">CONTACT</h3>
          <div className="contact">
            <p>Email: harkalpandhari@email.com</p>
            <p>Phone: +91 9307309178</p>
            <p>Location: Parbhani, India</p>
          </div>
        </div>

      </div>





      <Footer />

    </div>
  );
}

export default Home;