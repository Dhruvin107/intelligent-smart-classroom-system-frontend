import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/superadmin/ManageDepartments.css";

const ManageDepartments = () => {
    const navigate = useNavigate();
    const [departments, setDepartments] = useState([]);
    const [formData, setFormData] = useState({ name: "", code: "" });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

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
        fetchDepartments();
    }, []);

    const fetchDepartments = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/superadmin/departments");
            const data = await response.json();
            setDepartments(data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching departments:", error);
            setError("Failed to load departments");
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!formData.name || !formData.code) {
            setError("Please fill all fields!");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/api/superadmin/departments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess("Department added successfully!");
                setFormData({ name: "", code: "" });
                fetchDepartments(); // Refresh the list
            } else {
                setError(data.message || "Failed to add department");
            }
        } catch (error) {
            console.error("Error adding department:", error);
            setError("Failed to add department");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this department?")) {
            return;
        }

        try {
            const response = await fetch(`http://localhost:5000/api/superadmin/departments/${id}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess("Department deleted successfully!");
                fetchDepartments(); // Refresh the list
            } else {
                setError(data.message || "Failed to delete department");
            }
        } catch (error) {
            console.error("Error deleting department:", error);
            setError("Failed to delete department");
        }
    };

    return (
        <div className="sa-layout">
            {/* Sidebar */}
            <aside className="sa-sidebar">
                <h2 className="sa-logo">SmartClass Admin</h2>
                <nav className="sa-menu">
                    <Link to="/superadmin-dashboard">Dashboard</Link>
                    <Link to="/manage-departments" className="active">Manage Departments</Link>
                    <Link to="/manage-admins">Manage Admins</Link>
                    <button onClick={handleLogout} className="sa-logout-btn">Logout</button>
                </nav>
            </aside>

            {/* Main */}
            <main className="sa-main">
                <header className="sa-header">
                    <h1>🏫 Manage Departments</h1>
                    <p>Add, edit, or remove university departments efficiently.</p>
                </header>

                {/* Messages */}
                {error && (
                    <div style={{ padding: "10px", backgroundColor: "#f44336", color: "white", marginBottom: "20px", borderRadius: "5px" }}>
                        {error}
                    </div>
                )}
                {success && (
                    <div style={{ padding: "10px", backgroundColor: "#4CAF50", color: "white", marginBottom: "20px", borderRadius: "5px" }}>
                        {success}
                    </div>
                )}

                {/* Add Department Form */}
                <section className="sa-form-card">
                    <h2>➕ Add New Department</h2>
                    <form className="sa-form" onSubmit={handleAdd}>
                        <div className="form-group">
                            <label>Department Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Eg: Computer Science"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Department Code</label>
                            <input
                                type="text"
                                name="code"
                                placeholder="Eg: CS"
                                value={formData.code}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="sa-btn">
                            Add Department
                        </button>
                    </form>
                </section>

                {/* Department Table */}
                <section className="sa-table-section">
                    <h2>📋 Departments List</h2>
                    {loading ? (
                        <p style={{ textAlign: "center", padding: "20px" }}>Loading departments...</p>
                    ) : (
                        <table className="sa-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Department Name</th>
                                    <th>Code</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {departments.map((dept, index) => (
                                    <tr key={dept._id}>
                                        <td>{index + 1}</td>
                                        <td>{dept.name}</td>
                                        <td>{dept.code}</td>
                                        <td>
                                            <Link
                                                to={`/edit-dept/${dept._id}`}
                                                state={{ department: dept }}
                                                className="action-btn edit"
                                            >
                                                ✏️ Edit
                                            </Link>
                                            <button
                                                className="action-btn delete"
                                                onClick={() => handleDelete(dept._id)}
                                            >
                                                🗑 Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {departments.length === 0 && (
                                    <tr>
                                        <td colSpan="4" style={{ textAlign: "center", color: "#666" }}>
                                            No departments available.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    )}
                </section>
            </main>
        </div>
    );
};

export default ManageDepartments;
