
import './Skill.css'
import Footer from './Footer'

function Skills() {
  return (
    <div>
      <div className="card">
        {/* LEFT */}
        <div className="left">
          <div className="left-inner">
            {/* Photo */}
            <div className="photo-wrap">
              <div className="photo-ring">
                <h1>PH</h1>
              </div>
            </div>
            {/* Name */}
            <div className="l-name">Pandhari Ramkishana Harkal</div>
            <div className="l-role">
              <span>⚛ React Developer</span>
            </div>
            <div className="l-div" />
            {/* Contact */}
            <div className="l-block">
              <div className="l-sh">Contact</div>
              <div className="c-item">
                <div className="c-icon">
                  <svg viewBox="0 0 16 16">
                    <path d="M2 4l6 5 6-5M2 4h12v8H2z" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="c-text">harkalpandhari03@gmail.com</div>
              </div>
              <div className="c-item">
                <div className="c-icon">
                  <svg viewBox="0 0 16 16">
                    <rect x={3} y={1} width={10} height={14} rx="1.5" />
                    <circle cx={8} cy={12} r="0.8" fill="#7ec8ff" stroke="none" />
                  </svg>
                </div>
                <div className="c-text">9307309178</div>
              </div>
              <div className="c-item">
                <div className="c-icon">
                  <svg viewBox="0 0 16 16">
                    <path d="M8 1C5.2 1 3 3.2 3 6c0 3.5 5 9 5 9s5-5.5 5-9c0-2.8-2.2-5-5-5z" />
                    <circle cx={8} cy={6} r="1.5" />
                  </svg>
                </div>
                <div className="c-text">Sailu, Maharashtra, India</div>
              </div>
            </div>
             {/* Skills */}
            <div className="l-block">
              <div className="l-sh">Technical Skills</div>
              <div className="mineral-sub-label">Frontend</div>
              <div className="skill-grid">
                <span className="s-pill">HTML5</span>
                <span className="s-pill">CSS3</span>
                <span className="s-pill">Bootstrap</span>
                <span className="s-pill">JavaScript</span>
              </div>
              <div className="mineral-sub-label">React JS Core</div>
              <div className="skill-grid">
                <span className="s-pill">Components</span>
                <span className="s-pill">Props</span>
                <span className="s-pill">State</span>
                <span className="s-pill">useState</span>
                <span className="s-pill">useEffect</span>
                <span className="s-pill">Events</span>
                <span className="s-pill">Cond. Render</span>
              </div>
            </div>
            {/* Education */}
            <div className="l-block">
              <div className="l-sh">Education</div>
              <div className="edu-card">
                <div className="edu-title">12th — HSC</div>
                <div className="edu-school">Prabhu Krupa M.V. Whagi</div>
                <span className="edu-badge">60%</span>
              </div>
            </div>
            {/* Languages */}
            <div className="l-block">
              <div className="l-sh">Languages</div>
              <div className="lang-row">
                <span className="lang-name">Marathi</span>
                <div className="lang-bar">
                  <div className="lang-fill" style={{ width: "100%" }} />
                </div>
              </div>
              <div className="lang-row">
                <span className="lang-name">Hindi</span>
                <div className="lang-bar">
                  <div className="lang-fill" style={{ width: "100%" }} />
                </div>
              </div>
              <div className="lang-row">
                <span className="lang-name">English</span>
                <div className="lang-bar">
                  <div className="lang-fill" style={{ width: "78%" }} />
                </div>
              </div>
            </div>
            {/* Strengths */}
            <div className="l-block">
              <div className="l-sh">Strengths</div>
              <div className="str-item">
                <span className="str-dot" />
                Quick Learner
              </div>
              <div className="str-item">
                <span className="str-dot" />
                Problem Solving
              </div>
              <div className="str-item">
                <span className="str-dot" />
                Attention to Detail
              </div>
              <div className="str-item">
                <span className="str-dot" />
                Team Collaboration
              </div>
              <div className="str-item">
                <span className="str-dot" />
                Self-Motivated
              </div>
              <div className="str-item">
                <span className="str-dot" />
                Adaptability
              </div>
            </div>
          </div>
        </div>





        <div className="right">

          <div className="r-block">
            <div className="r-sh">
              {/* <svg viewBox="0 0 16 16"> */}
              {/* <circle cx={8} cy={8} r={6} /> */}
              {/* <path d="M8 5v3l2 2" /> */}
              {/* </svg> */}
              Professional Summary
            </div>
            <div className="r-line" />
            <p className="summary-text">
              Motivated and detail-oriented <strong>fresher React Developer</strong>{" "}
              with a solid foundation in{" "}
              <strong>HTML, CSS, Bootstrap, JavaScript</strong>, and{" "}
              <strong>React JS</strong>. Proficient in building component-based UIs,
              managing state with <strong>useState</strong>, handling side effects
              with <strong>useEffect</strong>, and consuming REST APIs using Axios
              Fetch API. Passionate about crafting responsive, user-friendly
              web applications and eager to grow in a dynamic team environment.
            </p>
          </div>
          {/* Projects */}
          <div className="r-block">
            <div className="r-sh">
              {/* <svg viewBox="0 0 16 16">
            <rect x={1} y={3} width={14} height={10} rx="1.5" />
            <path d="M5 7h6M5 10h4" />
          </svg> */}
              Projects
            </div>
            <div className="r-line" />
            <div className="proj-card">
              <div className="proj-num">Project 01</div>
              <div className="proj-name">Responsive Portfolio Website</div>
              <div className="proj-tags">
                <span className="proj-tag">HTML5</span>
                <span className="proj-tag">CSS3</span>
                <span className="proj-tag">Bootstrap</span>
              </div>
              <div className="proj-desc">
                Designed and developed a fully responsive personal portfolio
                website. Implemented mobile-first design using Bootstrap grid system
                and custom CSS for cross-device compatibility.
              </div>
            </div>
            <div className="proj-card">
              <div className="proj-num">Project 02</div>
              <div className="proj-name">React Todo App</div>
              <div className="proj-tags">
                <span className="proj-tag">React JS</span>
                <span className="proj-tag">useState</span>
                <span className="proj-tag">Component Design</span>
              </div>
              <div className="proj-desc">
                Built a functional task management application using React JS with
                add and delete operations. Real-time UI updates using useState hook
                with clean component architecture.
              </div>
            </div>
            <div className="proj-card">
              <div className="proj-num">Project 03</div>
              <div className="proj-name">API Fetch App</div>
              <div className="proj-tags">
                <span className="proj-tag">React JS</span>
                <span className="proj-tag">Axios</span>
                <span className="proj-tag">Fetch API</span>
                <span className="proj-tag">useEffect</span>
              </div>
              <div className="proj-desc">
                Developed a dynamic data display app that fetches live data from a
                public REST API. Used useEffect for lifecycle management and Axios
                for HTTP requests with loading state handling.
              </div>
            </div>
          </div>
          {/* Declaration */}
          <div className="r-block">
            <div className="r-sh">
              {/* <svg viewBox="0 0 16 16">
            <path d="M8 1l2 4 5 .7-3.5 3.5.8 5L8 12l-4.3 2.2.8-5L1 5.7 6 5z" />
          </svg> */}
              Declaration
            </div>
            <div className="r-line" />
            <div className="decl-box">
              <p className="decl-text">
                I hereby declare that all the information provided in this resume is
                true and accurate to the best of my knowledge and belief. I take
                full responsibility for the correctness of the above-mentioned
                details.
              </p>
              <div className="sig-row">
                <div className="sig-box">
                  <div className="sig-label">Date</div>
                  <div className="sig-line" />
                  <div className="sig-val">__ / __ / ______</div>
                </div>
                <div className="sig-box">
                  <div className="sig-label">Signature</div>
                  <div className="sig-line" />
                  <div className="sig-val">Pandhari R. Harkal</div>
                </div>
                <div className="sig-box">
                  <div className="sig-label">Place</div>
                  <div className="sig-line" />
                  <div className="sig-val">Sailu, Maharashtra</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ clear: "both" }} />
      </div>
      <Footer />


    </div>
  );
}

export default Skills;