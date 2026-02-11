import React, { useState } from "react";
import "../../styles/auth/Maintenance_Staff.css";

const MaintenanceStaff = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    expertise: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/maintenance/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        setFormData({
          fullName: "",
          email: "",
          password: "",
          phone: "",
          expertise: "",
        });
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server error. Try again later.");
    }
  };


  return (
    <div className="maintenance-container">
      <div className="maintenance-box">
        <h2>Maintenance Staff Registration</h2>
        <p>Fill in your details to create an account</p>

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          {/* Expertise */}
          <div className="form-group">
            <label>Expertise / Specialization</label>
            <input
              type="text"
              name="expertise"
              placeholder="Enter your maintenance expertise"
              value={formData.expertise}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="maintenance-btn">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default MaintenanceStaff;
