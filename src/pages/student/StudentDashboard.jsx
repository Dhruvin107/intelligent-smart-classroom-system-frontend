import React, { useEffect, useState } from "react";
import "../../styles/student/StudentDashboard.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    todaysLectures: 0,
    freeRooms: 0,
    pendingIssues: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const user = localStorage.getItem("user");
    if (!user || userRole !== "Student") {
      navigate("/");
      return;
    }
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);

      // Fetch classroom count
      const classroomRes = await axios.get("http://localhost:5000/api/classrooms/count");
      const totalClassrooms = classroomRes.data.count || 0;

      // Fetch issue stats
      const issueStatsRes = await axios.get("http://localhost:5000/api/issues/stats");
      const pendingIssues = issueStatsRes.data.pendingCount || 0;

      setStats({
        todaysLectures: 5, // Static for now - can be made dynamic with timetable integration
        freeRooms: totalClassrooms, // Total rooms (can be filtered for free rooms later)
        pendingIssues,
      });

      setLoading(false);
    } catch (error) {
      console.error("Dashboard fetch error", error);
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
    <div className="student-layout">
      {/* Sidebar */}
      <aside className="student-sidebar">
        <h2 className="student-logo">SmartClass</h2>

        <nav className="student-menu">
          <Link to="/student-dashboard" className="active">
            Dashboard
          </Link>
          <Link to="/view-timetable">View Timetable</Link>
          <Link to="/free-room-finder">Free Room Finder</Link>
          <Link to="/student-report-issue">Report Issue</Link>
          <button onClick={handleLogout} className="logout-link">Logout</button>
        </nav>
      </aside>

      {/* Main Section */}
      <main className="student-main">
        {/* Header */}
        <header className="student-header">
          <h1>🎓 Student Dashboard</h1>
          <p>
            Welcome to Smart Classroom System. Check timetable, find free rooms,
            and report classroom issues easily.
          </p>
        </header>

        {loading ? (
          <div style={{ textAlign: "center", padding: "50px" }}>
            <p>Loading dashboard...</p>
          </div>
        ) : (
          <>
            {/* Quick Stats */}
            <section className="student-stats">
              <div className="stat-card">
                <h3>📅 Today's Lectures</h3>
                <p>{stats.todaysLectures} Scheduled</p>
              </div>

              <div className="stat-card">
                <h3>🏫 Free Rooms Available</h3>
                <p>{stats.freeRooms} Rooms</p>
              </div>

              <div className="stat-card">
                <h3>🛠 Issues Reported</h3>
                <p>{stats.pendingIssues} Pending</p>
              </div>
            </section>

            {/* Actions Section */}
            <section className="student-actions">
              <h2>Quick Actions</h2>

              <div className="action-grid">
                <Link to="/view-timetable" className="action-box">
                  <h3>📖 View Timetable</h3>
                  <p>See your weekly schedule instantly.</p>
                </Link>

                <Link to="/free-room-finder" className="action-box">
                  <h3>🔍 Find Free Classroom</h3>
                  <p>Check which room or lab is vacant now.</p>
                </Link>

                <Link to="/student-report-issue" className="action-box">
                  <h3>🚨 Report Issue</h3>
                  <p>Report broken projector, fan, WiFi etc.</p>
                </Link>
              </div>
            </section>

            {/* Info Panel */}
            <section className="student-info">
              <h2>📌 Smart Campus Updates</h2>
              <p>
                SmartClass helps students and faculty manage classrooms efficiently.
                You can search free labs, view live schedules, and report issues
                instantly.
              </p>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default StudentDashboard;
