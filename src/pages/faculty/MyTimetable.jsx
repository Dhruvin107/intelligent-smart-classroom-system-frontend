import React, { useEffect, useState } from "react";
import "../../styles/faculty/MyTimetable.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const MyTimetable = () => {
  const navigate = useNavigate();
  const [department, setDepartment] = useState("Computer Engineering");

  // Fixed Days (UNCHANGED)
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  // DB State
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
    if (!userStr || userRole !== "Faculty") {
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
    <div className="faculty-layout">
      {/* Sidebar */}
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">SmartClass</h2>

        <nav className="menu">
          <Link to="/faculty-dashboard">Dashboard</Link>
          <Link to="/my-timetable">My Timetable</Link>
          <Link to="/report-issue">Report Issue</Link>
          <Link to="/search-classroom">Search Classroom</Link>
          <Link to="/profile">Profile</Link>
        </nav>

        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </aside>

      {/* Main Content */}
      <main className="faculty-main">
        <header className="faculty-header">
          <h1>📅 My Weekly Timetable</h1>
          <p>View your scheduled lectures and free slots</p>
        </header>

        <section className="timetable-card">
          <h2>Weekly Schedule</h2>

          <div className="timetable-wrapper">
            <table className="timetable-grid">
              <thead>
                <tr>
                  <th className="time-col">TIME</th>
                  {days.map((day) => (
                    <th key={day}>{day.toUpperCase()}</th>
                  ))}
                </tr>
              </thead>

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
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default MyTimetable;
