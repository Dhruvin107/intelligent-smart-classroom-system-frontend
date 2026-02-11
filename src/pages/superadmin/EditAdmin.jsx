import React, { useState, useEffect } from "react";
import "../../styles/superadmin/EditAdmin.css";
import { useNavigate, useLocation, useParams } from "react-router-dom";

const EditAdmin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    department: "",
    phone: "",
    experience: "",
    password: "", // Optional for update
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

    // Try to get admin from location state first
    if (location.state?.admin) {
      const admin = location.state.admin;
      setFormData({
        fullName: admin.fullName,
        email: admin.email,
        department: admin.department,
        phone: admin.phone,
        experience: admin.experience,
        password: "",
      });
      setLoading(false);
    } else if (id) {
      // Otherwise fetch from API
      fetchAdmin();
    }
  }, [id, location.state]);

  const fetchAdmin = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/superadmin/admins/${id}`);
      const data = await response.json();
      setFormData({
        fullName: data.fullName,
        email: data.email,
        department: data.department,
        phone: data.phone,
        experience: data.experience,
        password: "",
      });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching admin:", error);
      setError("Failed to load admin");
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Prepare update data (only include password if it's provided)
    const updateData = {
      fullName: formData.fullName,
      email: formData.email,
      department: formData.department,
      phone: formData.phone,
      experience: formData.experience,
    };

    if (formData.password) {
      updateData.password = formData.password;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/superadmin/admins/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Admin details updated successfully");
        navigate("/manage-admins");
      } else {
        setError(data.message || "Failed to update admin");
      }
    } catch (error) {
      console.error("Error updating admin:", error);
      setError("Failed to update admin");
    }
  };

  if (loading) {
    return (
      <div className="edit-admin-layout">
        <aside className="edit-admin-sidebar">
          <h2 className="edit-admin-logo">SmartClass</h2>
          <nav className="edit-admin-menu">
            <Link to="/superadmin-dashboard">Dashboard</Link>
            <Link to="/manage-departments">Manage Departments</Link>
            <Link to="/manage-admins" className="active">Manage Admins</Link>
            <button onClick={handleLogout} className="sa-logout-btn">Logout</button>
          </nav>
        </aside>
        <main className="edit-admin-main">
          <div style={{ textAlign: "center", padding: "50px" }}>
            <h2>Loading...</h2>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="edit-admin-layout">
      {/* Sidebar */}
      <aside className="edit-admin-sidebar">
        <h2 className="edit-admin-logo">SmartClass</h2>
        <nav className="edit-admin-menu">
          <Link to="/superadmin-dashboard">Dashboard</Link>
          <Link to="/manage-departments">Manage Departments</Link>
          <Link to="/manage-admins" className="active">
            Manage Admins
          </Link>
          <button onClick={handleLogout} className="sa-logout-btn">Logout</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="edit-admin-main">
        <header className="edit-admin-header">
          <h1>✏️ Edit Admin Details</h1>
          <p>Update the admin's information for department and access control.</p>
        </header>

        {/* Error Message */}
        {error && (
          <div style={{ padding: "10px", backgroundColor: "#f44336", color: "white", marginBottom: "20px", borderRadius: "5px" }}>
            {error}
          </div>
        )}

        <section className="edit-admin-card">
          <h2>Admin Information</h2>
          <form className="edit-admin-form" onSubmit={handleSubmit}>
            {/* Name */}
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                required
              />
            </div>

            {/* Department */}
            <div className="form-group">
              <label>Department</label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="Enter department"
                required
              />
            </div>

            {/* Phone */}
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            {/* Experience */}
            <div className="form-group">
              <label>Experience (Years)</label>
              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Enter years of experience"
                required
                min="0"
              />
            </div>

            {/* Password (Optional) */}
            <div className="form-group">
              <label>New Password (Leave blank to keep current)</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter new password (optional)"
                minLength="6"
              />
            </div>

            {/* Buttons */}
            <div className="form-buttons">
              <button type="submit" className="update-btn">
                💾 Update Admin
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate("/manage-admins")}
              >
                ❌ Cancel
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
};

export default EditAdmin;
