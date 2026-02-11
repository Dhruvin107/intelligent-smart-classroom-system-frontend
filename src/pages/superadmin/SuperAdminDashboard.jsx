import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/superadmin/SuperAdminDashboard.css";

const SuperAdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalDepartments: 0,
    totalAdmins: 0,
    totalClassrooms: 0,
    pendingRequests: 0,
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/");
  };

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const user = localStorage.getItem("user");
    if (!user || userRole !== "Super Admin") {
      navigate("/");
      return;
    }
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/superadmin/dashboard/stats");
      const data = await response.json();
      setStats(data.stats);
      setRecentActivity(data.recentActivity);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="sa-layout">
        <aside className="sa-sidebar">
          <h2 className="sa-logo">SmartClass Admin</h2>
          <nav className="sa-menu">
            <Link to="/superadmin-dashboard" className="active">Dashboard</Link>
            <Link to="/manage-departments">Manage Departments</Link>
            <Link to="/manage-admins">Manage Admins</Link>
            <button onClick={handleLogout} className="sa-logout-btn">Logout</button>
          </nav>
        </aside>
        <main className="sa-main">
          <div style={{ textAlign: "center", padding: "50px" }}>
            <h2>Loading...</h2>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="sa-layout">
      {/* Sidebar */}
      <aside className="sa-sidebar">
        <h2 className="sa-logo">SmartClass Admin</h2>
        <nav className="sa-menu">
          <Link to="/superadmin-dashboard" className="active">Dashboard</Link>
          <Link to="/manage-departments">Manage Departments</Link>
          <Link to="/manage-admins">Manage Admins</Link>
          <button onClick={handleLogout} className="sa-logout-btn">Logout</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="sa-main">
        {/* Header */}
        <header className="sa-header">
          <h1>🏛 Super Admin Dashboard</h1>
          <p>
            Overview of university management. View departments, admins, and classroom stats.
          </p>
        </header>

        {/* Dashboard Cards */}
        <section className="sa-cards">
          <div className="sa-card">
            <h3>Total Departments</h3>
            <p className="sa-number">{stats.totalDepartments}</p>
            <span className="sa-desc">Active departments in the university</span>
          </div>

          <div className="sa-card">
            <h3>Total Admins</h3>
            <p className="sa-number">{stats.totalAdmins}</p>
            <span className="sa-desc">Department-level administrators</span>
          </div>

          <div className="sa-card">
            <h3>Pending Requests</h3>
            <p className="sa-number">{stats.pendingRequests}</p>
            <span className="sa-desc">Maintenance or approval tasks</span>
          </div>
        </section>

        {/* Additional Info / Table */}
        <section className="sa-table-section">
          <h2>Recent Admin Activity</h2>
          <table className="sa-table">
            <thead>
              <tr>
                <th>Admin Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Registered On</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.length > 0 ? (
                recentActivity.map((admin) => (
                  <tr key={admin._id}>
                    <td>{admin.fullName}</td>
                    <td>{admin.email}</td>
                    <td>{admin.department}</td>
                    <td>{new Date(admin.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center", color: "#666" }}>
                    No recent activity
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};

export default SuperAdminDashboard;
