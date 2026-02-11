import React, { useEffect, useState } from "react";
import "../../styles/admin/AddFaculty.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AddFaculty = () => {
  const navigate = useNavigate();

  // ===================================================
  // ✅ Auto Generate Employee ID + Password
  // ===================================================
  const generateEmployeeId = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `MU-FAC-${randomNum}`;
  };

  const generatePassword = () => {
    return Math.random().toString(36).slice(-8); // Example: a8f9k2p1
  };

  // ✅ Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    department: "Computer Engineering",
    designation: "Assistant Professor",
    employeeId: generateEmployeeId(),
    experience: "",
    qualification: "",
    gender: "Male",
    status: "Active",
    password: generatePassword(),
    specialization: "Teaching",
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/");
  };

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const user = localStorage.getItem("user");
    if (!user || userRole !== "Admin (HOD)") {
      navigate("/");
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ===================================================
  // ✅ Submit Faculty To Backend
  // ===================================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.experience ||
      !formData.qualification
    ) {
      alert("❌ Please fill all required fields!");
      return;
    }

    try {
      // ✅ Send Data To Backend
      const res = await axios.post(
        "http://localhost:5000/api/faculty/register",
        formData
      );

      alert("✅ Faculty Added & Password Sent to Email!");

      // ✅ Reset Form with New Auto Values
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        department: "Computer Engineering",
        designation: "Assistant Professor",
        employeeId: generateEmployeeId(),
        experience: "",
        qualification: "",
        gender: "Male",
        status: "Active",
        password: generatePassword(),
        specialization: "Teaching",
      });
    } catch (error) {
      alert(error.response?.data?.message || "❌ Faculty Registration Failed!");
    }
  };

  return (
    <div className="af-layout">
      {/* Sidebar */}
      <aside className="af-sidebar">
        <h2 className="af-logo">SmartClass</h2>

        <nav className="af-menu">
          <Link to="/admin-dashboard">Dashboard</Link>
          <Link to="/faculty-management">Faculty Management</Link>
          <Link to="/add-faculty" className="active">
            Add Faculty
          </Link>
          <Link to="/timetable-builder">Timetable Builder</Link>
          <Link to="/reports">Reports</Link>
          <Link to="/" onClick={() => navigate("/")}>
            Logout
          </Link>
        </nav>
      </aside>

      {/* Main */}
      <main className="af-main">
        {/* Header */}
        <header className="af-header">
          <div>
            <h1>➕ Add Faculty</h1>
            <p>Create a new faculty profile and manage teaching staff easily.</p>
          </div>

          <div className="af-header-actions">
            <Link to="/faculty-management" className="af-back-btn">
              ⬅ Back to Faculty Management
            </Link>
          </div>
        </header>

        {/* Form Card */}
        <section className="af-form-card">
          <h2>Faculty Registration Form</h2>

          <form className="af-form" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="af-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>

            {/* Email */}
            <div className="af-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* Phone */}
            <div className="af-group">
              <label>Phone Number *</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            {/* Employee ID Auto */}
            <div className="af-group">
              <label>Employee ID (Auto Generated)</label>
              <input type="text" value={formData.employeeId} disabled />
            </div>

            {/* Department */}
            <div className="af-group">
              <label>Department</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
              >
                <option>Computer Engineering</option>
                <option>Information Technology</option>
                <option>Mechanical Engineering</option>
                <option>Electrical Engineering</option>
                <option>Civil Engineering</option>
                <option>MBA</option>
              </select>
            </div>

            {/* Designation */}
            <div className="af-group">
              <label>Designation</label>
              <select
                name="designation"
                value={formData.designation}
                onChange={handleChange}
              >
                <option>Assistant Professor</option>
                <option>Associate Professor</option>
                <option>Professor</option>
                <option>HOD</option>
              </select>
            </div>

            {/* Experience */}
            <div className="af-group">
              <label>Experience (Years) *</label>
              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
              />
            </div>

            {/* Qualification */}
            <div className="af-group">
              <label>Qualification *</label>
              <input
                type="text"
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
              />
            </div>

            {/* Gender */}
            <div className="af-group">
              <label>Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            {/* Status */}
            <div className="af-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            {/* Submit */}
            <div className="af-btn-row">
              <button type="submit" className="af-btn-primary">
                ✅ Add Faculty & Send Email
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
};

export default AddFaculty;
