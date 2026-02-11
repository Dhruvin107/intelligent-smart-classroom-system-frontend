import React, { useEffect, useState } from "react";
import "../../styles//admin/FacultyManagement.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const FacultyManagement = () => {
  const navigate = useNavigate();
  const [facultyData, setFacultyData] = useState([]);

  // =======================================================
  // ✅ Fetch Faculty List From MongoDB
  // =======================================================
  const fetchFaculty = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/faculty/all");

      setFacultyData(res.data.faculty);
    } catch (error) {
      console.log("Faculty Fetch Error:", error);
    }
  };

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
      return;
    }
    fetchFaculty();
  }, []);

  // =======================================================
  // ✅ Delete Faculty Function
  // =======================================================
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this faculty?"))
      return;

    try {
      const res = await axios.delete(
        `http://localhost:5000/api/faculty/delete/${id}`,
      );

      alert(res.data.message);

      // ✅ Refresh Faculty List
      fetchFaculty();
    } catch (error) {
      console.log("Delete Error:", error);
      alert("❌ Delete Failed!");
    }
  };

  return (
    <div className="faculty-page">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">SmartClass</h2>

        <nav className="menu">
          <Link to="/admin-dashboard">Dashboard</Link>
          <Link to="/faculty-management" className="active">
            Faculty Management
          </Link>
          <Link to="/timetable-builder">Timetable Builder</Link>
          <Link to="/reports">Reports</Link>
          <button onClick={handleLogout} className="logout-link">Logout</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="faculty-content">
        {/* Header */}
        <header className="faculty-header">
          <h1>Faculty Management</h1>
          <Link className="add-btn" to="/add-faculty">
            ➕ Add Faculty
          </Link>
        </header>

        {/* Faculty Table */}
        <section className="faculty-table-box">
          <h2>Faculty List</h2>

          <table className="faculty-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Faculty Name</th>
                <th>Department</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {facultyData.length > 0 ? (
                facultyData.map((faculty, index) => (
                  <tr key={faculty._id}>
                    <td>{index + 1}</td>
                    <td>{faculty.fullName}</td>
                    <td>{faculty.department}</td>

                    <td>
                      <span className="status active">Active</span>
                    </td>

                    <td>
                      {/* ✅ FIXED EDIT BUTTON */}
                      <Link
                        className="action-btn edit"
                        to="/edit-faculty"
                        state={{ facultyId: faculty._id }}
                      >
                        ✏ Edit
                      </Link>

                      {/* ✅ Delete */}
                      <button
                        className="action-btn delete"
                        onClick={() => handleDelete(faculty._id)}
                      >
                        🗑 Remove
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No Faculty Found ❌
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};

export default FacultyManagement;
