import React, { useEffect, useState } from "react";
import "../../styles/maintenance/UpdateIssueStatus.css";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api/axios";

const UpdateIssueStatus = () => {
    const navigate = useNavigate();
    const [requests, setRequests] = useState([]);

    // ======================================
    // 📌 Fetch Pending Issues from Database
    // ======================================
    const fetchIssues = async () => {
        try {
            const res = await API.get("/issues/pending");
            setRequests(res.data);
        } catch (error) {
            alert("❌ Failed to load issues");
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
        fetchIssues();
    }, []);

    // ======================================
    // 📌 Update Issue Status
    // ======================================
    const handleStatusUpdate = async (id) => {
        try {
            await API.put(`/issues/resolve/${id}`);
            alert("✅ Issue marked as Resolved");
            fetchIssues();
        } catch (error) {
            alert("❌ Failed to update status");
        }
    };

    return (
        <div className="maintenance-layout">
            {/* Sidebar */}
            <aside className="maintenance-sidebar">
                <h2 className="maintenance-logo">SmartClass</h2>

                <nav className="maintenance-menu">
                    <Link to="/maintenance-dashboard">Dashboard</Link>
                    <Link to="/resolved-requests">Resolved Requests</Link>
                    <Link to="/update-issue-status" className="active">Update Issue</Link>
                    <Link to="/maintenance-profile">Profile</Link>
                    <button onClick={handleLogout} className="logout-btn">Logout</button>
                </nav>
            </aside>

            {/* Main */}
            <main className="maintenance-main">
                <header className="maintenance-header">
                    <h1>🛠 Update Issue Status</h1>
                    <p>Mark pending classroom or lab issues as resolved after completion.</p>
                </header>

                <section className="update-table-section">
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Room</th>
                                    <th>Issue</th>
                                    <th>Priority</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.map((req, index) => (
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
                                            <span className={`status ${req.status.toLowerCase()}`}>
                                                {req.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button
                                                className="update-btn"
                                                onClick={() => handleStatusUpdate(req._id)}
                                            >
                                                ✅ Mark Resolved
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {requests.length === 0 && (
                                    <tr>
                                        <td colSpan="7" style={{ textAlign: "center", color: "gray" }}>
                                            No pending issues found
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

export default UpdateIssueStatus;
