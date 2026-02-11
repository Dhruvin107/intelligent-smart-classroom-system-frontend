import React, { useState } from "react";
import axios from "axios";
import "../../styles/auth/Admin(HOD).css";

const AdminHOD = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    department: "",
    phone: "",
    experience: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:5000/api/admin/register",
        formData
      );
      console.log("Backend response:", response.data);
      alert("✅ Admin Registered Successfully!");
      setFormData({
        fullName: "",
        email: "",
        password: "",
        department: "",
        phone: "",
        experience: "",
      });
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      alert(
        "❌ Registration Failed: " +
          (error.response?.data?.message || error.message)
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-box">
        <h2>Admin (HOD) Registration</h2>
        <p>Fill your details to create an account</p>

        <form onSubmit={handleSubmit}>
          {["fullName", "email", "password", "department", "phone", "experience"].map(
            (field) => (
              <div className="form-group" key={field}>
                <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                <input
                  type={field === "password" ? "password" : field === "experience" ? "number" : "text"}
                  name={field}
                  placeholder={`Enter ${field}`}
                  value={formData[field]}
                  onChange={handleChange}
                  required
                  min={field === "experience" ? "0" : undefined}
                />
              </div>
            )
          )}
          <button type="submit" className="admin-btn" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminHOD;
