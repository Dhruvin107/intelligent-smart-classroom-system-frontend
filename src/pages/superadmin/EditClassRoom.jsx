import React, { useState, useEffect } from "react";
import "../../styles/superadmin/EditClassRoom.css";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const EditClassRoom = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    room: "",
    type: "",
    capacity: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const user = localStorage.getItem("user");
    if (!user || userRole !== "Super Admin") {
      navigate("/");
      return;
    }

    // Try to get classroom from location state first
    if (location.state?.classroom) {
      const classroom = location.state.classroom;
      setFormData({
        room: classroom.room,
        type: classroom.type,
        capacity: classroom.capacity,
      });
      setLoading(false);
    } else if (id) {
      // Otherwise fetch from API
      fetchClassroom();
    }
  }, [id, location.state]);

  const fetchClassroom = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/superadmin/classrooms/${id}`);
      const data = await response.json();
      setFormData({
        room: data.room,
        type: data.type,
        capacity: data.capacity,
      });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching classroom:", error);
      setError("Failed to load classroom");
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
      const response = await fetch(`http://localhost:5000/api/superadmin/classrooms/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          room: formData.room,
          type: formData.type,
          capacity: parseInt(formData.capacity),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Classroom updated successfully");
        navigate("/manage-classrooms");
      } else {
        setError(data.message || "Failed to update classroom");
      }
    } catch (error) {
      console.error("Error updating classroom:", error);
      setError("Failed to update classroom");
    }
  };

  if (loading) {
    return (
      <div className="edit-classroom-layout">
        <header className="edit-classroom-header">
          <h1>🏫 Edit Classroom Details</h1>
          <p>Loading...</p>
        </header>
      </div>
    );
  }

  return (
    <div className="edit-classroom-layout">
      {/* Header */}
      <header className="edit-classroom-header">
        <h1>🏫 Edit Classroom Details</h1>
        <p>Update classroom information such as room number, type, and capacity.</p>
      </header>

      {/* Error Message */}
      {error && (
        <div style={{ padding: "10px", backgroundColor: "#f44336", color: "white", marginBottom: "20px", borderRadius: "5px", maxWidth: "600px", margin: "0 auto 20px" }}>
          {error}
        </div>
      )}

      {/* Form Card */}
      <section className="edit-classroom-card">
        <form onSubmit={handleSubmit}>
          {/* Room Number */}
          <div className="form-group">
            <label>Room Number</label>
            <input
              type="text"
              name="room"
              placeholder="Eg: B-204 or Lab-2"
              value={formData.room}
              onChange={handleChange}
              required
            />
          </div>

          {/* Type */}
          <div className="form-group">
            <label>Room Type</label>
            <input
              type="text"
              name="type"
              placeholder="Eg: Lecture Hall, Computer Lab"
              value={formData.type}
              onChange={handleChange}
              required
            />
          </div>

          {/* Capacity */}
          <div className="form-group">
            <label>Seating Capacity</label>
            <input
              type="number"
              name="capacity"
              placeholder="Eg: 60"
              value={formData.capacity}
              onChange={handleChange}
              required
              min="1"
            />
          </div>

          {/* Buttons */}
          <div className="form-buttons">
            <button type="submit" className="submit-btn">💾 Update Classroom</button>
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/manage-classrooms")}
            >
              ❌ Cancel
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default EditClassRoom;
