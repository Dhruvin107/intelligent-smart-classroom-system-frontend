import React, { useState, useEffect } from "react";
import "../../styles/maintenance/Profile.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Profile = () => {
    const navigate = useNavigate();
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        role: "Maintenance Staff",
        phone: "",
        department: "",
        profilePic: "https://i.pravatar.cc/150?img=32",
    });

    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        const userRole = localStorage.getItem("role");
        const user = localStorage.getItem("user");
        if (!user || userRole !== "Maintenance Staff") {
            navigate("/");
            return;
        }
        fetchMaintenanceProfile();
    }, []);

    const fetchMaintenanceProfile = async () => {
        try {
            setLoading(true);

            // Get maintenance staff info from localStorage
            const user = JSON.parse(localStorage.getItem("user") || "{}");

            if (!user._id) {
                alert("Please login again");
                navigate("/");
                return;
            }

            // For now, use localStorage data
            // In future, you can create a GET endpoint for maintenance staff
            setProfile({
                name: user.fullName || "Maintenance Staff",
                email: user.email || "",
                role: "Maintenance Staff",
                phone: user.phone || "",
                department: user.expertise || "General Maintenance",
                profilePic: "https://i.pravatar.cc/150?img=32",
            });

            setLoading(false);
        } catch (error) {
            console.error("Error fetching maintenance profile:", error);
            setLoading(false);
        }
    };

    // Handle input change
    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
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

            // Update localStorage for now
            // In future, create PUT endpoint for maintenance staff update
            const updatedUser = {
                ...user,
                fullName: profile.name,
                email: profile.email,
                phone: profile.phone,
                expertise: profile.department,
            };

            localStorage.setItem("user", JSON.stringify(updatedUser));

            setEditMode(false);
            alert("✅ Profile updated successfully!");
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
        <div className="maintenance-layout">
            {/* Sidebar */}
            <aside className="maintenance-sidebar">
                <h2 className="maintenance-logo">SmartClass</h2>

                <nav className="maintenance-menu">
                    <Link to="/maintenance-dashboard">Dashboard</Link>
                    <Link to="/resolved-requests">Resolved Requests</Link>
                    <Link to="/update-issue-status">Update Issue</Link>
                    <Link to="/maintenance-profile" className="active">Profile</Link>
                    <button onClick={handleLogout} className="logout-link">Logout</button>
                </nav>
            </aside>

            {/* Main */}
            <main className="maintenance-main">
                <header className="maintenance-header">
                    <h1>👤 My Profile</h1>
                    <p>View and edit your profile information for maintenance staff panel.</p>
                </header>

                {loading ? (
                    <div style={{ textAlign: "center", padding: "50px" }}>
                        <p>Loading profile...</p>
                    </div>
                ) : (
                    <section className="profile-card">
                        <div className="profile-left">
                            <img src={profile.profilePic} alt="Profile" className="profile-img" />
                            <h2>{profile.name}</h2>
                            <p>{profile.role}</p>
                        </div>

                        <div className="profile-right">
                            <form onSubmit={handleSave}>
                                {/* Name */}
                                <div className="form-group">
                                    <label>Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={profile.name}
                                        onChange={handleChange}
                                        disabled={!editMode}
                                        required
                                    />
                                </div>

                                {/* Email */}
                                <div className="form-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={profile.email}
                                        onChange={handleChange}
                                        disabled={!editMode}
                                        required
                                    />
                                </div>

                                {/* Phone */}
                                <div className="form-group">
                                    <label>Phone</label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={profile.phone}
                                        onChange={handleChange}
                                        disabled={!editMode}
                                        required
                                    />
                                </div>

                                {/* Department */}
                                <div className="form-group">
                                    <label>Expertise</label>
                                    <input
                                        type="text"
                                        name="department"
                                        value={profile.department}
                                        onChange={handleChange}
                                        disabled={!editMode}
                                        required
                                    />
                                </div>

                                {/* Buttons */}
                                <div className="profile-btns">
                                    {editMode ? (
                                        <>
                                            <button type="submit" className="save-btn" disabled={updating}>
                                                {updating ? "Saving..." : "💾 Save"}
                                            </button>
                                            <button
                                                type="button"
                                                className="cancel-btn"
                                                onClick={() => setEditMode(false)}
                                                disabled={updating}
                                            >
                                                ❌ Cancel
                                            </button>
                                        </>
                                    ) : (
                                        <button
                                            type="button"
                                            className="edit-btn"
                                            onClick={() => setEditMode(true)}
                                        >
                                            ✏️ Edit Profile
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
};

export default Profile;
