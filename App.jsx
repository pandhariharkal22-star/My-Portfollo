import { Routes, Route, BrowserRouter } from "react-router-dom";
import { useState, useEffect } from "react";

import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Navbar from "./pages/Navbar";

function App() {
  const [notifCount, setNotifCount] = useState(0);

  // 🌙 Read saved theme from localStorage (default: "dark")
  const [theme, setTheme] = useState(
    () => localStorage.getItem("app_theme") || "dark"
  );

  // Apply theme class to <body> whenever theme changes
  useEffect(() => {
    document.body.classList.remove("light", "dark"); // Remove old class
    document.body.classList.add(theme);              // Add new class
    localStorage.setItem("app_theme", theme);        // Save preference
  }, [theme]);

  // Toggle between dark and light
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <BrowserRouter>
      <Navbar notifCount={notifCount} theme={theme} toggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<Home setNotifCount={setNotifCount} />} />
        <Route path="/contect" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;



// import React from 'react'
// import Post_methad from './Post_methad'
// import Put from './Put'
// import List_api from './List_api'
// import Search_user from './Search_user'

// function App() {
//   return (
//     <div>
//       <Post_methad/>
//       <Put/>
//       <List_api/>
//       <Search_user/>
//     </div>
//   )
// }

// export default App