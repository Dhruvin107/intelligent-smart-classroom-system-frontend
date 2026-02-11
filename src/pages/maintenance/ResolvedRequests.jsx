import React, { useEffect, useState } from "react";
import "../../styles/maintenance/ResolvedRequests.css";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api/axios";

const ResolvedRequests = () => {
    const navigate = useNavigate();
    const [resolvedRequests, setResolvedRequests] = useState([]);

    // ======================================
    // 📌 Fetch Resolved Issues from Database
    // ======================================
    const fetchResolvedIssues = async () => {
        try {
            const res = await API.get("/issues/resolved");
            setResolvedRequests(res.data);
        } catch (error) {
            alert("❌ Failed to load resolved issues");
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
        fetchResolvedIssues();
    }, []);

    return (
        <div className="maintenance-layout">
            {/* Sidebar */}
            <aside className="maintenance-sidebar">
                <h2 className="maintenance-logo">SmartClass</h2>

                <nav className="maintenance-menu">
                    <Link to="/maintenance-dashboard">Dashboard</Link>
                    <Link to="/resolved-requests" className="active">Resolved Requests</Link>
                    <Link to="/update-issue-status">Update Issue</Link>
                    <Link to="/maintenance-profile">Profile</Link>
                    <button onClick={handleLogout} className="logout-btn">Logout</button>
                </nav>
            </aside>

            {/* Main */}
            <main className="maintenance-main">
                {/* Header */}
                <header className="maintenance-header">
                    <h1>✅ Resolved Maintenance Requests</h1>
                    <p>All previously resolved classroom or lab issues for your reference.</p>
                </header>

                {/* Resolved Requests Table */}
                <section className="resolved-table-section">
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Room</th>
                                    <th>Issue</th>
                                    <th>Priority</th>
                                    <th>Description</th>
                                    <th>Resolved On</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {resolvedRequests.map((req, index) => (
                                    <tr key={req._id}>
                                        <td>{index + 1}</td>
                                        <td>{req.room}</td>
                                        <td>{req.issueType}</td>
                                        <td>
                                            <span className={`priority ${req.priority.toLowerCase()}`}>
                                                {req.priority}
                                            </span>
                                        </td>
                                        <td>{req.description}</td>
                                        <td>
                                            {new Date(req.updatedAt).toLocaleDateString()}
                                        </td>
                                        <td>
                                            <span className="status resolved">Resolved</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {resolvedRequests.length === 0 && (
                            <p style={{ marginTop: "15px", color: "gray" }}>
                                No resolved requests yet.
                            </p>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default ResolvedRequests;
