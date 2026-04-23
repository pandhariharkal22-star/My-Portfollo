import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-left">
          <h2>PANDHARI</h2>
          <p>Frontend Developer | React Developer 🚀</p>
        </div>

        <div className="footer-center">
          <p>📧 harkalpandhari@email.com</p>
          <p>📞 +91 9307309178</p>
          <p>📍 Maharashtra, India</p>
        </div>

        <div className="footer-right">
          <div className="icons">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://mail.google.com" aria-label="Email">
              <i className="fas fa-envelope"></i>
            </a>
          </div>

          <div className="download-actions">
            {/* Resume Download Button */}
            <a href="/Pandhari_Resume.pdf" download="Pandhari_Resume.pdf" className="download-btn">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
              </svg>
              <span>Resume</span>
            </a>

            {/* Website Download Button */}
            <a href="/Pandhari_Resume_Website.zip" download="Pandhari_Resume_Website.zip" className="download-btn website-btn">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10zm-9.91-4c.03.33.16.63.35.89.2.27.46.49.77.63L10.5 17 14 13l-3.5-4-.71 1.48c-.31.14-.57.36-.77.63-.19.26-.32.56-.35.89H8v2h.09z" />
              </svg>
              <span>Website</span>
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Pandhari Harkal | All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;
