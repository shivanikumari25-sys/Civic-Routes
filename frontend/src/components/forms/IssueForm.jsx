
import { useState } from "react";
import { MapPin, Upload, Send } from "lucide-react";
import "./IssueForm.css";

function IssueForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
    priority: "Medium",
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    if (image) data.append("image", image);

    if (onSubmit) onSubmit(data);
  };

  return (
    <form className="cr-issue-form" onSubmit={handleSubmit}>
      <div className="cr-form-heading">
        <h2>Report a Civic Issue</h2>
        <p>Provide details about the problem in your area.</p>
      </div>

      <div className="cr-form-group">
        <label>Issue Title *</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter issue title"
          required
        />
      </div>

      <div className="cr-form-group">
        <label>Issue Category *</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select category</option>
          <option value="Road Damage">Road Damage</option>
          <option value="Garbage">Garbage</option>
          <option value="Water Leakage">Water Leakage</option>
          <option value="Street Light">Street Light</option>
          <option value="Drainage">Drainage</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="cr-form-group">
        <label>Description *</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the issue..."
          rows="5"
          required
        />
      </div>

      <div className="cr-form-group">
        <label>Location *</label>
        <div className="cr-location-input">
          <MapPin size={18} />
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Enter area or address"
            required
          />
        </div>
      </div>

      <div className="cr-form-group">
        <label>Priority</label>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Urgent">Urgent</option>
        </select>
      </div>

      <div className="cr-form-group">
        <label>Upload Issue Image</label>
        <label className="cr-upload-box">
          <Upload size={22} />
          <span>{image ? image.name : "Choose an image"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </label>
      </div>

      <button type="submit" className="cr-issue-submit">
        <Send size={17} /> Submit Complaint
      </button>
    </form>
  );
}

export default IssueForm;
