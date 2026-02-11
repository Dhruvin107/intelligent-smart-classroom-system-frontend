import React, { useEffect, useState } from "react";
import "../../styles/maintenance/MaintenanceDashboard.css";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api/axios";

const MaintenanceDashboard = () => {
  const navigate = useNavigate();
  const [pendingCount, setPendingCount] = useState(0);
  const [resolvedCount, setResolvedCount] = useState(0);
  const [totalRequests, setTotalRequests] = useState(0);
  const [recentRequests, setRecentRequests] = useState([]);

  // ======================================
  // 📌 Fetch Dashboard Stats
  // ======================================
  const fetchStats = async () => {
    try {
      const res = await API.get("/issues/stats");
      setPendingCount(res.data.pendingCount);
      setResolvedCount(res.data.resolvedCount);
      setTotalRequests(res.data.totalRequests);
    } catch (error) {
      alert("❌ Failed to load dashboard stats");
    }
  };

  // ======================================
  // 📌 Fetch Recent Issues
  // ======================================
  const fetchRecentRequests = async () => {
    try {
      const res = await API.get("/issues/recent");
      setRecentRequests(res.data);
    } catch (error) {
      alert("❌ Failed to load recent requests");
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
    if (!user || userRole !== "Maintenance Staff") {
      navigate("/");
      return;
    }
    fetchStats();
    fetchRecentRequests();
  }, []);

  return (
    <div className="maintenance-layout">
      {/* Sidebar */}
      <aside className="maintenance-sidebar">
        <h2 className="maintenance-logo">SmartClass</h2>

        <nav className="maintenance-menu">
          <Link to="/maintenance-dashboard" className="active">Dashboard</Link>
          <Link to="/resolved-requests">Resolved Requests</Link>
          <Link to="/update-issue-status">Update Issue</Link>
          <Link to="/maintenance-profile">Profile</Link>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="maintenance-main">
        {/* Header */}
        <header className="maintenance-header">
          <h1>🛠 Maintenance Dashboard</h1>
          <p>Welcome back! Monitor pending requests and update issue statuses efficiently.</p>
        </header>

        {/* Stats Cards */}
        <div className="stats-cards">
          <div className="card pending">
            <h3>Pending Requests</h3>
            <p>{pendingCount}</p>
          </div>
          <div className="card resolved">
            <h3>Resolved Requests</h3>
            <p>{resolvedCount}</p>
          </div>
          <div className="card total">
            <h3>Total Requests</h3>
            <p>{totalRequests}</p>
          </div>
        </div>

        {/* Recent Requests Table */}
        <section className="recent-requests">
          <h2>📄 Recent Requests</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Room</th>
                  <th>Issue</th>
                  <th>Priority</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentRequests.map((req, index) => (
                  <tr key={req._id}>
                    <td>{index + 1}</td>
                    <td>{req.room}</td>
                    <td>{req.issueType}</td>
                    <td>
                      <span className={`priority ${req.priority.toLowerCase()}`}>
                        {req.priority}
                      </span>
                    </td>
                    <td>
                      <span className={req.status === "Resolved" ? "status resolved" : "status pending"}>
                        {req.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {recentRequests.length === 0 && (
              <p style={{ marginTop: "15px", color: "gray" }}>
                No recent requests found.
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default MaintenanceDashboard;
