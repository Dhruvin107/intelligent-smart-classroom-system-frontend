import React, { useEffect, useState } from "react";
import "../../styles/admin/AdminDashboard.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState({
    totalFaculty: 0,
    totalClassrooms: 0,
    ongoingLectures: 0,
    pendingIssues: 0,
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adminName, setAdminName] = useState("Admin");

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const user = localStorage.getItem("user");
    if (!user || userRole !== "Admin (HOD)") {
      navigate("/");
      return;
    }
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch faculty count
      const facultyRes = await axios.get("http://localhost:5000/api/faculty/all");
      const totalFaculty = facultyRes.data.faculty?.length || 0;

      // Fetch classroom count
      const classroomRes = await axios.get("http://localhost:5000/api/classrooms/count");
      const totalClassrooms = classroomRes.data.count || 0;

      // Fetch issue stats
      const issueStatsRes = await axios.get("http://localhost:5000/api/issues/stats");
      const pendingIssues = issueStatsRes.data.pendingCount || 0;

      // Fetch recent activities
      const recentIssuesRes = await axios.get("http://localhost:5000/api/issues/recent");
      const recentIssues = recentIssuesRes.data || [];

      // Get admin info from localStorage
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      if (user.fullName) {
        setAdminName(user.fullName);
      }

      setDashboardData({
        totalFaculty,
        totalClassrooms, // Real count from DB
        ongoingLectures: 18, // Can be made dynamic with timetable later
        pendingIssues,
      });

      // Format recent activities
      const activities = recentIssues.slice(0, 4).map((issue) => ({
        text: `Issue reported: ${issue.issueType} in ${issue.room}`,
        icon: "⚠️",
        status: issue.status,
      }));

      setRecentActivities(activities);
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
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">SmartClass</h2>

        <nav className="menu">
          <Link to="/admin-dashboard" className="active">Dashboard</Link>
          <Link to="/faculty-management">Faculty Management</Link>
          <Link to="/timetable-builder">Timetable Builder</Link>
          <Link to="/reports">Reports</Link>
          <button onClick={handleLogout} className="logout-link">Logout</button>
        </nav>
      </aside>

      {/* Main Section */}
      <main className="main-content">
        {/* Header */}
        <header className="top-header">
          <h1>Admin Dashboard</h1>
          <div className="profile-box">
            <p>Welcome, {adminName} 👋</p>
            <span className="admin-role">Admin (HOD)</span>
          </div>
        </header>

        {loading ? (
          <div style={{ textAlign: "center", padding: "50px" }}>
            <p>Loading dashboard data...</p>
          </div>
        ) : (
          <>
            {/* Dashboard Cards */}
            <section className="cards">
              <div className="card">
                <h3>Total Faculty</h3>
                <p>{dashboardData.totalFaculty}</p>
                <span>Active Staff Members</span>
              </div>

              <div className="card">
                <h3>Total Classrooms</h3>
                <p>{dashboardData.totalClassrooms}</p>
                <span>Across All Blocks</span>
              </div>

              <div className="card">
                <h3>Ongoing Lectures</h3>
                <p>{dashboardData.ongoingLectures}</p>
                <span>Currently Running</span>
              </div>

              <div className="card">
                <h3>Pending Issues</h3>
                <p>{dashboardData.pendingIssues}</p>
                <span>Maintenance Requests</span>
              </div>
            </section>

            {/* Recent Activity */}
            <section className="activity">
              <h2>Recent Activities</h2>

              <div className="activity-box">
                <ul>
                  {recentActivities.length > 0 ? (
                    recentActivities.map((activity, index) => (
                      <li key={index}>
                        {activity.icon} {activity.text} - <b>{activity.status}</b>
                      </li>
                    ))
                  ) : (
                    <li>No recent activities found</li>
                  )}
                </ul>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
