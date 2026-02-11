import React, { useEffect, useState } from "react";
import "../../styles/admin/EditFaculty.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const EditFaculty = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Get Faculty ID from FacultyManagement Page
  const facultyId = location.state?.facultyId;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    experience: "",
    qualification: "",
    gender: "",
    status: "Active",
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/");
  };

  // =======================================================
  // ✅ Fetch Faculty Data By ID
  // =======================================================
  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const user = localStorage.getItem("user");
    if (!user || userRole !== "Admin (HOD)") {
      navigate("/");
      return;
    }

    if (!facultyId) {
      alert("Faculty ID Missing ❌");
      navigate("/faculty-management");
      return;
    }

    const fetchFaculty = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/faculty/get/${facultyId}`
        );

        setFormData(res.data.faculty);
      } catch (error) {
        console.log("Faculty Fetch Error:", error);
      }
    };

    fetchFaculty();
  }, [facultyId, navigate]);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // =======================================================
  // ✅ Update Faculty Data
  // =======================================================
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/faculty/update/${facultyId}`,
        formData
      );

      alert("✅ Faculty Updated Successfully!");
      navigate("/faculty-management");
    } catch (error) {
      console.log("Update Error:", error);
      alert("❌ Update Failed");
    }
  };

  return (
    <div className="ef-layout">
      {/* Sidebar */}
      <aside className="ef-sidebar">
        <h2 className="ef-logo">SmartClass</h2>

        <nav className="ef-menu">
          <Link to="/admin-dashboard">Dashboard</Link>
          <Link to="/faculty-management" className="active">
            Faculty Management
          </Link>
          <Link to="/add-faculty">Add Faculty</Link>
          <Link to="/timetable-builder">Timetable Builder</Link>
          <Link to="/reports">Reports</Link>
          <button onClick={handleLogout} className="logout-link">Logout</button>
        </nav>
      </aside>

      {/* Main */}
      <main className="ef-main">
        {/* Header */}
        <header className="ef-header">
          <h1>✏ Edit Faculty Profile</h1>

          <Link to="/faculty-management" className="ef-back-btn">
            ⬅ Back
          </Link>
        </header>

        {/* Form */}
        <section className="ef-form-card">
          <form className="ef-form" onSubmit={handleUpdate}>
            <div className="ef-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="ef-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="ef-group">
              <label>Phone *</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="ef-group">
              <label>Department</label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleChange}
              />
            </div>

            {/* Buttons */}
            <div className="ef-btn-row">
              <button type="submit" className="ef-btn-primary">
                ✅ Update Faculty
              </button>

              <button
                type="button"
                className="ef-btn-secondary"
                onClick={() => navigate("/faculty-management")}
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

export default EditFaculty;
