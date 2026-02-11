import React, { useEffect, useState } from "react";
import "../../styles/student/StudentReportIssue.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const StudentReportIssue = () => {
  const navigate = useNavigate();
  const [issueData, setIssueData] = useState({
    room: "",
    issueType: "Projector",
    priority: "Medium",
    description: "",
  });

  const [complaintHistory, setComplaintHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  // ================================
  // 🔄 Fetch Complaint History
  // ================================
  const fetchIssues = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/issues/recent");
      setComplaintHistory(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/");
  };

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const user = localStorage.getItem("user");
    if (!user || userRole !== "Student") {
      navigate("/");
      return;
    }
    fetchIssues();
  }, []);

  // ================================
  // 🧾 Handle Input Change
  // ================================
  const handleChange = (e) => {
    setIssueData({ ...issueData, [e.target.name]: e.target.value });
  };

  // ================================
  // 🚀 Submit Issue to DB
  // ================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/issues/report", issueData);

      alert("✅ Issue Reported Successfully");

      setIssueData({
        room: "",
        issueType: "Projector",
        priority: "Medium",
        description: "",
      });

      fetchIssues();
    } catch (error) {
      alert("❌ Failed to submit issue");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="student-layout">
      {/* Sidebar */}
      <aside className="student-sidebar">
        <h2 className="student-logo">SmartClass</h2>

        <nav className="student-menu">
          <Link to="/student-dashboard">Dashboard</Link>
          <Link to="/view-timetable">View Timetable</Link>
          <Link to="/free-room-finder">Free Room Finder</Link>
          <Link to="/student-report-issue" className="active">
            Report Issue
          </Link>
          <button onClick={handleLogout} className="logout-link">Logout</button>
        </nav>
      </aside>

      {/* Main */}
      <main className="student-main">
        <header className="student-header">
          <h1>🛠 Report Classroom Issue</h1>
          <p>
            Facing any problem in classrooms or labs? Submit an issue instantly.
          </p>
        </header>

        {/* Issue Form */}
        <section className="issue-card">
          <h2>📌 Submit New Complaint</h2>

          <form className="issue-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Room Number</label>
              <input
                type="text"
                name="room"
                placeholder="Enter Room (Eg: B-204)"
                value={issueData.room}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Issue Category</label>
              <select
                name="issueType"
                value={issueData.issueType}
                onChange={handleChange}
              >
                <option>Projector</option>
                <option>Fan</option>
                <option>Light</option>
                <option>Computer Issue</option>
                <option>AC Problem</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Priority Level</label>
              <select
                name="priority"
                value={issueData.priority}
                onChange={handleChange}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>

            <div className="form-group full">
              <label>Description</label>
              <textarea
                name="description"
                placeholder="Explain the issue clearly..."
                value={issueData.description}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Submitting..." : "Submit Issue 🚀"}
            </button>
          </form>
        </section>

        {/* Complaint History */}
        <section className="history-card">
          <h2>📄 Your Previous Complaints</h2>

          <div className="table-wrapper">
            <table className="history-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Room</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {complaintHistory.length > 0 ? (
                  complaintHistory.map((c, index) => (
                    <tr key={c._id}>
                      <td>{index + 1}</td>
                      <td>{c.room}</td>
                      <td>{c.issueType}</td>
                      <td>
                        <span
                          className={`priority ${c.priority.toLowerCase()}`}
                        >
                          {c.priority}
                        </span>
                      </td>
                      <td>
                        <span
                          className={
                            c.status === "Resolved"
                              ? "status resolved"
                              : "status pending"
                          }
                        >
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="no-data">
                      ❌ No complaints found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default StudentReportIssue;
