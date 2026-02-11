import React, { useEffect, useState } from "react";
import "../../styles/student/ViewTimetable.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const ViewTimetable = () => {
  const navigate = useNavigate();
  const [department, setDepartment] = useState("Computer Engineering");

  // Fixed Days
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  // DB States
  const [timeSlots, setTimeSlots] = useState([]);
  const [timetable, setTimetable] = useState({});

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/");
  };

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const userStr = localStorage.getItem("user");
    if (!userStr || userRole !== "Student") {
      navigate("/");
      return;
    }

    const user = JSON.parse(userStr);
    if (user.department) setDepartment(user.department);

    const fetchTimetable = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/timetable/${user.department || "Computer Engineering"}`
        );

        const dbTimetable = res.data.timetable || {};
        setTimetable(dbTimetable);

        // Collect unique time slots
        const slotSet = new Set();
        Object.values(dbTimetable).forEach((dayObj) => {
          Object.keys(dayObj).forEach((slot) => {
            slotSet.add(slot.replace("-", " - "));
          });
        });

        setTimeSlots([...slotSet].sort());
      } catch (error) {
        console.error("Failed to fetch timetable");
      }
    };

    fetchTimetable();
  }, []);

  // ================= GET LECTURE =================
  const getLecture = (day, uiSlot) => {
    const dbSlot = uiSlot.replace(" - ", "-");
    return timetable?.[day]?.[dbSlot];
  };

  return (
    <div className="student-layout">
      {/* Sidebar */}
      <aside className="student-sidebar">
        <h2 className="student-logo">SmartClass</h2>

        <nav className="student-menu">
          <Link to="/student-dashboard">Dashboard</Link>
          <Link to="/view-timetable" className="active">
            View Timetable
          </Link>
          <Link to="/free-room-finder">Free Room Finder</Link>
          <Link to="/student-report-issue">Report Issue</Link>
          <button onClick={handleLogout} className="logout-link">Logout</button>
        </nav>
      </aside>

      {/* Main */}
      <main className="student-main">
        {/* Header */}
        <header className="student-header">
          <h1>📅 Weekly Timetable</h1>
          <p>View your complete weekly lecture schedule.</p>
        </header>

        {/* Timetable Table */}
        <section className="tt-card">
          <h2>📌 Student Timetable View</h2>

          <div className="tt-wrapper">
            <table className="tt-grid">
              {/* Table Header */}
              <thead>
                <tr>
                  <th className="time-col">TIME</th>
                  {days.map((day) => (
                    <th key={day}>{day.toUpperCase()}</th>
                  ))}
                </tr>
              </thead>

              {/* Table Body */}
              <tbody>
                {timeSlots.map((slot) => (
                  <tr key={slot}>
                    <td className="time-slot">{slot}</td>

                    {days.map((day) => {
                      const lecture = getLecture(day, slot);

                      return (
                        <td key={day} className="lecture-cell">
                          {lecture ? (
                            <div className="lecture-box">
                              <h4>{lecture.subject}</h4>
                              <p>{lecture.location}</p>
                              <small>{lecture.faculty}</small>
                            </div>
                          ) : (
                            <span className="free-slot">FREE</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}

                {timeSlots.length === 0 && (
                  <tr>
                    <td colSpan="6" style={{ textAlign: "center", color: "gray" }}>
                      No timetable available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ViewTimetable;
