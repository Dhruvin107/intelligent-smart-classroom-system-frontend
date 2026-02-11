import React, { useState, useEffect } from "react";
import "../../styles/admin/Reports.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Reports = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const user = localStorage.getItem("user");
    if (!user || userRole !== "Admin (HOD)") {
      navigate("/");
      return;
    }
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);

      // Fetch all issues (pending and resolved)
      const [pendingRes, resolvedRes] = await Promise.all([
        axios.get("http://localhost:5000/api/issues/pending"),
        axios.get("http://localhost:5000/api/issues/resolved"),
      ]);

      const pendingIssues = pendingRes.data || [];
      const resolvedIssues = resolvedRes.data || [];

      // Combine all issues
      const allIssues = [
        ...pendingIssues.map((issue) => ({
          id: issue._id,
          issue: issue.issueType,
          location: issue.room,
          date: new Date(issue.createdAt).toLocaleDateString(),
          status: issue.status,
        })),
        ...resolvedIssues.map((issue) => ({
          id: issue._id,
          issue: issue.issueType,
          location: issue.room,
          date: new Date(issue.createdAt).toLocaleDateString(),
          status: issue.status,
        })),
      ];

      setReports(allIssues);

      // Calculate stats
      const pending = allIssues.filter((r) => r.status === "Pending").length;
      const resolved = allIssues.filter((r) => r.status === "Resolved").length;
      const inProgress = allIssues.filter((r) => r.status === "In Progress").length;

      setStats({
        total: allIssues.length,
        pending,
        inProgress,
        resolved,
      });

      setLoading(false);
    } catch (error) {
      console.error("Error fetching reports:", error);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/");
  };

  const handleExport = () => {
    // Create CSV content
    const csvContent = [
      ["ID", "Issue", "Location", "Date Reported", "Status"],
      ...reports.map((r) => [r.id, r.issue, r.location, r.date, r.status]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    // Create download link
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `maintenance_reports_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="rp-layout">
      {/* Sidebar */}
      <aside className="rp-sidebar">
        <h2 className="rp-logo">SmartClass</h2>

        <nav className="rp-menu">
          <Link to="/admin-dashboard">Dashboard</Link>
          <Link to="/faculty-management">Faculty Management</Link>
          <Link to="/timetable-builder">Timetable Builder</Link>
          <Link to="/reports" className="active">Reports</Link>
          <button onClick={handleLogout} className="logout-link">Logout</button>
        </nav>
      </aside>

      {/* Main */}
      <main className="rp-main">
        {/* Header */}
        <header className="rp-header">
          <h1>🛠 Maintenance Reports</h1>
          <p>
            View and manage classroom infrastructure issues and maintenance
            requests.
          </p>
        </header>

        {loading ? (
          <div style={{ textAlign: "center", padding: "50px" }}>
            <p>Loading reports...</p>
          </div>
        ) : (
          <>
            {/* Summary Cards */}
            <section className="rp-summary">
              <div className="rp-card">
                <h3>Total Reports</h3>
                <p>{stats.total}</p>
              </div>

              <div className="rp-card pending">
                <h3>Pending</h3>
                <p>{stats.pending}</p>
              </div>

              <div className="rp-card progress">
                <h3>In Progress</h3>
                <p>{stats.inProgress}</p>
              </div>

              <div className="rp-card resolved">
                <h3>Resolved</h3>
                <p>{stats.resolved}</p>
              </div>
            </section>

            {/* Reports Table */}
            <section className="rp-table-card">
              <div className="rp-table-header">
                <h2>📌 Maintenance Issue List</h2>

                <button className="rp-export-btn" onClick={handleExport}>
                  ⬇ Export Report
                </button>
              </div>

              <table className="rp-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Issue</th>
                    <th>Location</th>
                    <th>Date Reported</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {reports.length > 0 ? (
                    reports.map((report) => (
                      <tr key={report.id}>
                        <td>{report.id.slice(-6)}</td>
                        <td>{report.issue}</td>
                        <td>{report.location}</td>
                        <td>{report.date}</td>

                        <td>
                          <span
                            className={`rp-status ${report.status
                              .toLowerCase()
                              .replace(" ", "-")}`}
                          >
                            {report.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" style={{ textAlign: "center" }}>
                        No reports found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default Reports;
