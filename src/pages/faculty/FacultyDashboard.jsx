import React, { useEffect, useState } from "react";
import "../../styles/faculty/FacultyDashboard.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const FacultyDashboard = () => {
  const navigate = useNavigate();
  const [facultyName, setFacultyName] = useState("Faculty");
  const [dashboardStats, setDashboardStats] = useState({
    todaysLectures: 0,
    freeClassrooms: 0,
    pendingIssues: 0,
  });
  const [quickUpdates, setQuickUpdates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const user = localStorage.getItem("user");
    if (!user || userRole !== "Faculty") {
      navigate("/");
      return;
    }
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Get faculty info from localStorage
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      if (user.fullName) {
        setFacultyName(user.fullName);
      }

      // Fetch issue stats
      const issueStatsRes = await axios.get("http://localhost:5000/api/issues/stats");
      const pendingIssues = issueStatsRes.data.pendingCount || 0;

      // Fetch recent issues for quick updates
      const recentIssuesRes = await axios.get("http://localhost:5000/api/issues/recent");
      const recentIssues = recentIssuesRes.data || [];

      // Format quick updates
      const updates = recentIssues.slice(0, 3).map((issue) =>
        `${issue.issueType} reported in ${issue.room}`
      );

      setDashboardStats({
        todaysLectures: 3, // Static for now - can be made dynamic with timetable integration
        freeClassrooms: 5, // Static for now - can be made dynamic
        pendingIssues,
      });

      setQuickUpdates(updates);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="faculty-dashboard">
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

        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header Navbar */}
        <header className="top-navbar">
          <h1>Faculty Dashboard</h1>
          <div className="user-info">
            <span>👨‍🏫 {facultyName}</span>
          </div>
        </header>

        {loading ? (
          <div style={{ textAlign: "center", padding: "50px" }}>
            <p>Loading dashboard...</p>
          </div>
        ) : (
          <>
            {/* Dashboard Cards */}
            <section className="cards-section">
              <div className="card">
                <h3>📚 Today's Lectures</h3>
                <p>{dashboardStats.todaysLectures} Scheduled</p>
              </div>

              <div className="card">
                <h3>🏫 Free Classrooms</h3>
                <p>{dashboardStats.freeClassrooms} Available Now</p>
              </div>

              <div className="card">
                <h3>🛠 Pending Issues</h3>
                <p>{dashboardStats.pendingIssues} Reported</p>
              </div>
            </section>

            {/* Content Area */}
            <section className="dashboard-content">
              <h2>Welcome Back 👋</h2>
              <p>
                Here you can manage your timetable, control live lectures, search
                classroom availability, and report maintenance issues instantly.
              </p>

              <div className="info-box">
                <h3>🔔 Quick Updates</h3>
                <ul>
                  {quickUpdates.length > 0 ? (
                    quickUpdates.map((update, index) => (
                      <li key={index}>{update}</li>
                    ))
                  ) : (
                    <li>No recent updates</li>
                  )}
                  <li>{dashboardStats.freeClassrooms} classrooms are currently vacant</li>
                </ul>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default FacultyDashboard;
