import React, { useEffect, useState } from "react";
import "../../styles/admin/TimetableBuilder.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const TimetableBuilder = () => {
  const navigate = useNavigate();
  const [department, setDepartment] = useState("Computer Engineering");

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  const [timeSlots, setTimeSlots] = useState([]);
  const [timetable, setTimetable] = useState({});

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/");
  };

  const [formData, setFormData] = useState({
    day: "Monday",
    startTime: "",
    endTime: "",
    subject: "",
    faculty: "",
    location: "",
  });

  // ✏️ Edit State
  const [editData, setEditData] = useState(null);

  // ================= FETCH =================
  const fetchTimetable = async (dept = department) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/timetable/${dept}`
      );

      const dbTimetable = res.data.timetable || {};
      setTimetable(dbTimetable);

      const slots = new Set();
      Object.values(dbTimetable).forEach((dayObj) => {
        Object.keys(dayObj).forEach((slot) => slots.add(slot));
      });

      setTimeSlots([...slots]);
    } catch {
      setTimetable({});
      setTimeSlots([]);
    }
  };

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const userStr = localStorage.getItem("user");
    if (!userStr || userRole !== "Admin (HOD)") {
      navigate("/");
      return;
    }

    const user = JSON.parse(userStr);
    if (user.department) setDepartment(user.department);

    fetchTimetable(user.department || "Computer Engineering");
  }, []);

  // ================= FORM CHANGE =================
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ================= ADD =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { day, startTime, endTime, subject, faculty, location } = formData;

    if (!startTime || !endTime || !subject || !faculty || !location) {
      alert("Please fill all fields");
      return;
    }

    await axios.post("http://localhost:5000/api/timetable/add", {
      department,
      day,
      startTime,
      endTime,
      subject,
      faculty,
      location,
    });

    fetchTimetable();

    setFormData({
      day: "Monday",
      startTime: "",
      endTime: "",
      subject: "",
      faculty: "",
      location: "",
    });
  };

  // ================= DELETE =================
  const handleDelete = async (day, slot) => {
    if (!window.confirm("Delete this lecture?")) return;

    await axios.delete("http://localhost:5000/api/timetable/delete", {
      data: {
        department,
        day,
        timeSlot: slot,
      },
    });

    fetchTimetable();
  };

  // ================= EDIT =================
  const handleEdit = (day, slot, lec) => {
    const [startTime, endTime] = slot.split("-");

    setEditData({
      day,
      oldSlot: slot,
      startTime,
      endTime,
      subject: lec.subject,
      faculty: lec.faculty,
      location: lec.location,
    });
  };

  const handleUpdate = async () => {
    const { day, oldSlot, startTime, endTime, subject, faculty, location } =
      editData;

    // delete old
    await axios.delete("http://localhost:5000/api/timetable/delete", {
      data: { department, day, timeSlot: oldSlot },
    });

    // add updated
    await axios.post("http://localhost:5000/api/timetable/add", {
      department,
      day,
      startTime,
      endTime,
      subject,
      faculty,
      location,
    });

    setEditData(null);
    fetchTimetable();
  };

  const getLecture = (day, slot) => timetable?.[day]?.[slot];

  return (
    <div className="tt-layout">
      {/* Sidebar */}
      <aside className="tt-sidebar">
        <h2 className="tt-logo">SmartClass</h2>
        <nav className="tt-menu">
          <Link to="/admin-dashboard">Dashboard</Link>
          <Link to="/faculty-management">Faculty</Link>
          <Link to="/timetable-builder" className="active">
            Timetable
          </Link>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </nav>
      </aside>

      {/* Main */}
      <main className="tt-main">
        <header className="tt-header">
          <h1>📅 Weekly Timetable Builder</h1>
          <p>Department: {department}</p>
        </header>

        {/* Add Form */}
        <section className="tt-form-card">
          <h2>➕ Add Lecture Slot</h2>

          <form className="tt-form" onSubmit={handleSubmit}>
            <select name="day" value={formData.day} onChange={handleChange}>
              {days.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>

            <input
              type="time"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
            />
            <input
              type="time"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
            />

            <input
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
            />
            <input
              name="faculty"
              value={formData.faculty}
              onChange={handleChange}
              placeholder="Faculty"
            />
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Class / Lab"
            />

            <button className="tt-btn">Add Lecture</button>
          </form>
        </section>

        {/* Timetable */}
        <section className="tt-grid-card">
          <h2>📌 Weekly Timetable</h2>

          <table className="tt-grid">
            <thead>
              <tr>
                <th>TIME</th>
                {days.map((d) => (
                  <th key={d}>{d}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {timeSlots.map((slot) => (
                <tr key={slot}>
                  <td className="time-slot">{slot}</td>

                  {days.map((day) => {
                    const lec = getLecture(day, slot);

                    return (
                      <td key={day}>
                        {lec ? (
                          <div className="lecture-box">
                            <h4>{lec.subject}</h4>
                            <p>{lec.location}</p>
                            <span>{lec.faculty}</span>

                            <div className="lec-actions">
                              <button
                                className="edit-btn"
                                onClick={() => handleEdit(day, slot, lec)}
                              >
                                Edit
                              </button>
                              <button
                                className="delete-btn"
                                onClick={() => handleDelete(day, slot)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ) : (
                          <span className="empty-cell">---</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* EDIT MODAL */}
        {editData && (
          <div className="modal">
            <div className="modal-box">
              <h3>Edit Lecture</h3>

              <input
                type="time"
                value={editData.startTime}
                onChange={(e) =>
                  setEditData({ ...editData, startTime: e.target.value })
                }
              />
              <input
                type="time"
                value={editData.endTime}
                onChange={(e) =>
                  setEditData({ ...editData, endTime: e.target.value })
                }
              />
              <input
                value={editData.subject}
                onChange={(e) =>
                  setEditData({ ...editData, subject: e.target.value })
                }
              />
              <input
                value={editData.faculty}
                onChange={(e) =>
                  setEditData({ ...editData, faculty: e.target.value })
                }
              />
              <input
                value={editData.location}
                onChange={(e) =>
                  setEditData({ ...editData, location: e.target.value })
                }
              />

              <div className="modal-actions">
                <button onClick={handleUpdate}>Update</button>
                <button onClick={() => setEditData(null)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default TimetableBuilder;
