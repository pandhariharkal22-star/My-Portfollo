import React, { useState } from 'react';
import './AddProjectSidebar.css';

function AddProjectSidebar({ onAdd, onClose }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  // When user picks an image, convert to base64 (so it can be saved in localStorage)
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result);  // base64 string
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !category) return;

    // Create new project object
    const newProject = {
      id: Date.now(),
      name,
      category,
      image: preview || null,
    };

    onAdd(newProject); // Send to parent (Projects.jsx)
    onClose();         // Close sidebar
  };

  return (
    <>
      {/* Dark overlay behind sidebar */}
      <div className="sidebar-overlay" onClick={onClose}></div>

      {/* Sidebar panel */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>Add New Project</h3>
          <button className="sidebar-close-btn" onClick={onClose}>✖</button>
        </div>

        <form onSubmit={handleSubmit} className="sidebar-form">
          <label>Project Name</label>
          <input
            type="text"
            placeholder="e.g. Portfolio Website"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Category / Type</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} required>
            <option value="">-- Select Category --</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Full Stack">Full Stack</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Mobile App">Mobile App</option>
            <option value="Other">Other</option>
          </select>

          <label>Project Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />

          {/* Image preview */}
          {preview && (
            <img src={preview} alt="Preview" className="image-preview" />
          )}

          <button type="submit" className="sidebar-submit-btn">
            ➕ Add Project
          </button>
        </form>
      </div>
    </>
  );
}

export default AddProjectSidebar;
