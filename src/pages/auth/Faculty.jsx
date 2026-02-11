import React, { useState } from "react";
import "../../styles/auth/Faculty.css";

const Faculty = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    department: "",
    phone: "",
    specialization: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/faculty/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);

        setFormData({
          fullName: "",
          email: "",
          password: "",
          department: "",
          phone: "",
          specialization: "",
        });
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Faculty Register Error:", error);
      alert("Server Error ❌");
    }
  };


  return (
    <div className="faculty-container">
      <div className="faculty-box">
        <h2>Faculty Registration</h2>
        <p>Fill in your details to create a faculty account</p>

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
              placeholder="Enter university email"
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

          {/* Department */}
          <div className="form-group">
            <label>Department</label>
            <input
              type="text"
              name="department"
              placeholder="Enter department name"
              value={formData.department}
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

          {/* Specialization */}
          <div className="form-group">
            <label>Specialization</label>
            <input
              type="text"
              name="specialization"
              placeholder="Enter your teaching specialization"
              value={formData.specialization}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="faculty-btn">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Faculty;
