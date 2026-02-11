import React, { useState, useEffect } from "react";
import "../../styles/faculty/Profile.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Profile = () => {
    const navigate = useNavigate();
    const [faculty, setFaculty] = useState({
        name: "",
        email: "",
        department: "",
        phone: "",
        designation: "",
    });
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        const userRole = localStorage.getItem("role");
        const user = localStorage.getItem("user");
        if (!user || userRole !== "Faculty") {
            navigate("/");
            return;
        }
        fetchFacultyProfile();
    }, []);

    const fetchFacultyProfile = async () => {
        try {
            setLoading(true);

            // Get faculty ID from localStorage
            const user = JSON.parse(localStorage.getItem("user") || "{}");

            if (!user._id) {
                alert("Please login again");
                navigate("/");
                return;
            }

            // Fetch faculty details
            const response = await axios.get(`http://localhost:5000/api/faculty/get/${user._id}`);

            if (response.data.faculty) {
                const facultyData = response.data.faculty;
                setFaculty({
                    name: facultyData.fullName || "",
                    email: facultyData.email || "",
                    department: facultyData.department || "",
                    phone: facultyData.phone || "",
                    designation: facultyData.designation || "",
                });
            }

            setLoading(false);
        } catch (error) {
            console.error("Error fetching faculty profile:", error);
            alert("Error loading profile. Please try again.");
            setLoading(false);
        }
    };

    // Handle Input Change
    const handleChange = (e) => {
        setFaculty({ ...faculty, [e.target.name]: e.target.value });
    };

    // Save Profile
    const handleSave = async (e) => {
        e.preventDefault();

        try {
            setUpdating(true);

            const user = JSON.parse(localStorage.getItem("user") || "{}");

            if (!user._id) {
                alert("Please login again");
                navigate("/");
                return;
            }

            // Update faculty profile
            const response = await axios.put(
                `http://localhost:5000/api/faculty/update/${user._id}`,
                {
                    fullName: faculty.name,
                    email: faculty.email,
                    department: faculty.department,
                    phone: faculty.phone,
                    designation: faculty.designation,
                }
            );

            if (response.data.updatedFaculty) {
                // Update localStorage with new data
                const updatedUser = {
                    ...user,
                    fullName: faculty.name,
                    email: faculty.email,
                    department: faculty.department,
                    phone: faculty.phone,
                    designation: faculty.designation,
                };
                localStorage.setItem("user", JSON.stringify(updatedUser));

                alert("✅ Profile Updated Successfully!");
            }

            setUpdating(false);
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("Error updating profile. Please try again.");
            setUpdating(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");
        navigate("/");
    };

    return (
        <div className="faculty-layout">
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

            {/* Main */}
            <main className="faculty-main">
                {/* Header */}
                <header className="faculty-header">
                    <h1>👤 Faculty Profile</h1>
                    <p>Manage your personal details and update your information.</p>
                </header>

                {loading ? (
                    <div style={{ textAlign: "center", padding: "50px" }}>
                        <p>Loading profile...</p>
                    </div>
                ) : (
                    <section className="profile-card">
                        {/* Avatar */}
                        <div className="profile-avatar">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                                alt="Faculty Avatar"
                            />
                            <h2>{faculty.name}</h2>
                            <span>{faculty.designation}</span>
                        </div>

                        {/* Profile Form */}
                        <form className="profile-form" onSubmit={handleSave}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={faculty.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={faculty.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Department</label>
                                <input
                                    type="text"
                                    name="department"
                                    value={faculty.department}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Phone Number</label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={faculty.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Designation</label>
                                <input
                                    type="text"
                                    name="designation"
                                    value={faculty.designation}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Save Button */}
                            <button type="submit" className="save-btn" disabled={updating}>
                                {updating ? "Saving..." : "💾 Save Profile"}
                            </button>
                        </form>
                    </section>
                )}
            </main>
        </div>
    );
};

export default Profile;
