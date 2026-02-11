import React, { useState } from "react";
import "../../styles/auth/Login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "Faculty",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Super Admin credentials (manually set)
  const superAdminCredentials = {
    email: "dhruvinkapadiya218@gmail.com",
    password: "Admin123",
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("❌ Please fill all fields");
      return;
    }

    setLoading(true);

    // Check for Super Admin manually
    if (formData.role === "Super Admin") {
      if (
        formData.email === superAdminCredentials.email &&
        formData.password === superAdminCredentials.password
      ) {
        const userData = { email: formData.email, role: "Super Admin" };
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("role", "Super Admin");
        localStorage.setItem("token", "dummy-superadmin-token"); // If token is needed

        alert("Login Successful ✅");
        navigate("/superadmin-dashboard");
      } else {
        setError("❌ Invalid Super Admin credentials");
      }
      setLoading(false);
      return;
    }

    // For other roles, continue normal API login
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ Store session data
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("role", formData.role);
        localStorage.setItem("token", data.token || "dummy-token"); // Backend seems not to send token yet, using dummy if missing

        alert(data.message);

        // Redirect based on role
        if (formData.role === "Admin (HOD)") {
          navigate("/admin-dashboard");
        } else if (formData.role === "Faculty") {
          navigate("/faculty-dashboard");
        } else if (formData.role === "Maintenance Staff") {
          navigate("/maintenance-dashboard");
        } else if (formData.role === "Student") {
          navigate("/student-dashboard");
        } else {
          navigate("/");
        }
      } else {
        setError(data.message || "Login failed ❌");
      }
    } catch (err) {
      console.error(err);
      setError("Server Error ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <h1>Smart Classroom System</h1>
        <p>
          Intelligent Classroom Monitoring & Maintenance Platform for Marwadi
          University.
        </p>
      </div>

      <div className="login-right">
        <div className="login-box">
          <h2>Welcome Back 👋</h2>
          <p>Please login to continue</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Select Role</label>
              <select name="role" value={formData.role} onChange={handleChange}>
                <option>Super Admin</option>
                <option>Admin (HOD)</option>
                <option>Faculty</option>
                <option>Maintenance Staff</option>
                <option>Student</option>
              </select>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your university email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="username"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />
            </div>

            {error && <p className="error-msg">{error}</p>}

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="login-footer">
            <p>
              Forgot your password? <span><a href="/forgot-password">Reset Here</a></span>
            </p>
            <p>
              Don’t have an account? <a href="/choose-role">Choose Role</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
