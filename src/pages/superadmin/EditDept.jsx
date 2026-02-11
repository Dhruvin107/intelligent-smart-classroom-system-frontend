import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import "../../styles/superadmin/EditDept.css";

const EditDept = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    code: "",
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

    // Try to get department from location state first
    if (location.state?.department) {
      setFormData({
        name: location.state.department.name,
        code: location.state.department.code,
      });
      setLoading(false);
    } else if (id) {
      // Otherwise fetch from API
      fetchDepartment();
    }
  }, [id, location.state]);

  const fetchDepartment = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/superadmin/departments/${id}`);
      const data = await response.json();
      setFormData({
        name: data.name,
        code: data.code,
      });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching department:", error);
      setError("Failed to load department");
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(`http://localhost:5000/api/superadmin/departments/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Department Updated Successfully");
        navigate("/manage-departments");
      } else {
        setError(data.message || "Failed to update department");
      }
    } catch (error) {
      console.error("Error updating department:", error);
      setError("Failed to update department");
    }
  };

  if (loading) {
    return (
      <div className="sa-layout">
        <aside className="sa-sidebar">
          <h2 className="sa-logo">SmartClass Admin</h2>
          <nav className="sa-menu">
            <Link to="/superadmin-dashboard">Dashboard</Link>
            <Link to="/manage-departments" className="active">Manage Departments</Link>
            <Link to="/manage-admins">Manage Admins</Link>
            <button onClick={handleLogout} className="sa-logout-btn">Logout</button>
          </nav>
        </aside>
        <main className="sa-main">
          <div style={{ textAlign: "center", padding: "50px" }}>
            <h2>Loading...</h2>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="sa-layout">
      {/* Sidebar */}
      <aside className="sa-sidebar">
        <h2 className="sa-logo">SmartClass Admin</h2>
        <nav className="sa-menu">
          <Link to="/superadmin-dashboard">Dashboard</Link>
          <Link to="/manage-departments" className="active">
            Manage Departments
          </Link>
          <Link to="/manage-admins">Manage Admins</Link>
          <button onClick={handleLogout} className="sa-logout-btn">Logout</button>
        </nav>
      </aside>

      {/* Main */}
      <main className="sa-main">
        {/* Header */}
        <header className="sa-header">
          <h1>✏️ Edit Department</h1>
          <p>Update department details such as name or code.</p>
        </header>

        {/* Error Message */}
        {error && (
          <div style={{ padding: "10px", backgroundColor: "#f44336", color: "white", marginBottom: "20px", borderRadius: "5px" }}>
            {error}
          </div>
        )}

        {/* Form Card */}
        <section className="sa-form-card">
          <h2>Department Details</h2>
          <form className="sa-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Department Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Eg: Computer Science"
                required
              />
            </div>

            <div className="form-group">
              <label>Department Code</label>
              <input
                type="text"
                name="code"
                value={formData.code}
                onChange={handleChange}
                placeholder="Eg: CS"
                required
              />
            </div>

            <button type="submit" className="sa-btn">
              Update Department
            </button>
          </form>
        </section>
      </main>
    </div>
  );
};

export default EditDept;
