import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/superadmin/ManageAdmins.css";

const ManageAdmins = () => {
    const navigate = useNavigate();
    const [admins, setAdmins] = useState([]);
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        department: "",
        phone: "",
        experience: "",
    });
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
        fetchAdmins();
    }, []);

    const fetchAdmins = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/superadmin/admins");
            const data = await response.json();
            setAdmins(data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching admins:", error);
            setError("Failed to load admins");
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

        if (!formData.fullName || !formData.email || !formData.password || !formData.department || !formData.phone || !formData.experience) {
            setError("Please fill all fields!");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/api/superadmin/admins", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess("Admin added successfully!");
                setFormData({
                    fullName: "",
                    email: "",
                    password: "",
                    department: "",
                    phone: "",
                    experience: "",
                });
                fetchAdmins(); // Refresh the list
            } else {
                setError(data.message || "Failed to add admin");
            }
        } catch (error) {
            console.error("Error adding admin:", error);
            setError("Failed to add admin");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this admin?")) {
            return;
        }

        try {
            const response = await fetch(`http://localhost:5000/api/superadmin/admins/${id}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess("Admin deleted successfully!");
                fetchAdmins(); // Refresh the list
            } else {
                setError(data.message || "Failed to delete admin");
            }
        } catch (error) {
            console.error("Error deleting admin:", error);
            setError("Failed to delete admin");
        }
    };

    return (
        <div className="sa-layout">
            {/* Sidebar */}
            <aside className="sa-sidebar">
                <h2 className="sa-logo">SmartClass Admin</h2>
                <nav className="sa-menu">
                    <Link to="/superadmin-dashboard">Dashboard</Link>
                    <Link to="/manage-departments">Manage Departments</Link>
                    <Link to="/manage-admins" className="active">Manage Admins</Link>
                    <button onClick={handleLogout} className="sa-logout-btn">Logout</button>
                </nav>
            </aside>

            {/* Main */}
            <main className="sa-main">
                <header className="sa-header">
                    <h1>👨‍🏫 Manage Admins</h1>
                    <p>View, add, edit, or remove HOD/Admin accounts easily.</p>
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

                {/* Add Admin Form */}
                <section className="sa-form-card">
                    <h2>➕ Add New Admin</h2>
                    <form className="sa-form" onSubmit={handleAdd}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Eg: Dr. Mehta"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="admin@university.edu"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Minimum 6 characters"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                minLength="6"
                            />
                        </div>

                        <div className="form-group">
                            <label>Department</label>
                            <input
                                type="text"
                                name="department"
                                placeholder="Eg: Computer Science"
                                value={formData.department}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Eg: +91 9876543210"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Experience (Years)</label>
                            <input
                                type="number"
                                name="experience"
                                placeholder="Eg: 5"
                                value={formData.experience}
                                onChange={handleChange}
                                required
                                min="0"
                            />
                        </div>

                        <button type="submit" className="sa-btn">Add Admin</button>
                    </form>
                </section>

                {/* Admin Table */}
                <section className="sa-table-section">
                    <h2>📋 Admins List</h2>
                    {loading ? (
                        <p style={{ textAlign: "center", padding: "20px" }}>Loading admins...</p>
                    ) : (
                        <table className="sa-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>Phone</th>
                                    <th>Experience</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {admins.map((admin, index) => (
                                    <tr key={admin._id}>
                                        <td>{index + 1}</td>
                                        <td>{admin.fullName}</td>
                                        <td>{admin.email}</td>
                                        <td>{admin.department}</td>
                                        <td>{admin.phone}</td>
                                        <td>{admin.experience} years</td>
                                        <td>
                                            <Link
                                                to={`/edit-admin/${admin._id}`}
                                                state={{ admin }}
                                                className="action-btn edit"
                                            >
                                                ✏️ Edit
                                            </Link>
                                            <button
                                                className="action-btn delete"
                                                onClick={() => handleDelete(admin._id)}
                                            >
                                                🗑 Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {admins.length === 0 && (
                                    <tr>
                                        <td colSpan="7" style={{ textAlign: "center", color: "#666" }}>
                                            No admins available.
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

export default ManageAdmins;
