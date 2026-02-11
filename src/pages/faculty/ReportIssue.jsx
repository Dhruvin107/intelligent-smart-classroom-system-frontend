import React, { useState, useEffect } from "react";
import "../../styles/faculty/ReportIssue.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const ReportIssue = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    room: "",
    issueType: "Projector Not Working",
    priority: "Medium",
    description: "",
  });

  const issueOptions = [
    { name: "Projector Not Working", icon: "📽" },
    { name: "Lights Not Working", icon: "💡" },
    { name: "Fan / AC Issue", icon: "❄" },
    { name: "HDMI Port Problem", icon: "🔌" },
    { name: "Internet / WiFi Issue", icon: "📶" },
    { name: "Computer System Fault", icon: "💻" },
    { name: "Other", icon: "⚠" },
  ];

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const user = localStorage.getItem("user");
    if (!user || userRole !== "Faculty") {
      navigate("/");
      return;
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ SUBMIT TO DATABASE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/issues/report", formData);

      alert("✅ Issue Reported Successfully");

      setFormData({
        room: "",
        issueType: "Projector Not Working",
        priority: "Medium",
        description: "",
      });
    } catch (error) {
      alert("❌ Failed to report issue");
      console.error(error);
    }
  };

  return (
    <div className="faculty-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">SmartClass</h2>

        <nav className="menu">
          <Link to="/faculty-dashboard">Dashboard</Link>
          <Link to="/my-timetable">My Timetable</Link>
          <Link to="/report-issue">Report Issue</Link>
          <Link to="/search-classroom">Search Classroom</Link>
          <Link to="/profile">Profile</Link>
        </nav>

        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </aside>

      <main className="faculty-main">
        <header className="faculty-header">
          <h1>🛠 Report Classroom Issue</h1>
          <p>
            Quickly report technical or infrastructure issues for fast
            maintenance resolution.
          </p>
        </header>

        <section className="issue-card">
          <h2>Issue Reporting Form</h2>

          <form className="issue-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Classroom / Lab Number</label>
              <input
                type="text"
                name="room"
                placeholder="Eg: B-204 or Lab-2"
                value={formData.room}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Select Issue Type</label>
              <div className="issue-grid">
                {issueOptions.map((issue, index) => (
                  <div
                    key={index}
                    className={`issue-box ${formData.issueType === issue.name ? "selected" : ""}`}
                    onClick={() =>
                      setFormData({ ...formData, issueType: issue.name })
                    }
                  >
                    <span className="issue-icon">{issue.icon}</span>
                    <p>{issue.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Priority Level</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>

            <div className="form-group">
              <label>Additional Details</label>
              <textarea
                name="description"
                placeholder="Explain the issue briefly..."
                value={formData.description}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              🚀 Submit Issue Report
            </button>
          </form>
        </section>
      </main>
    </div>
  );
};

export default ReportIssue;
