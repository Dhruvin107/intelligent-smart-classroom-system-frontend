import React, { useState, useEffect } from "react";
import "../../styles/student/FreeRoomFinder.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const FreeRoomFinder = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filterBlock, setFilterBlock] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedDay, setSelectedDay] = useState(
    new Date().toLocaleString("en-US", { weekday: "long" })
  );
  const [selectedTime, setSelectedTime] = useState(
    new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
  );
  const [isManual, setIsManual] = useState(false);

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const user = localStorage.getItem("user");
    if (!user || userRole !== "Student") {
      navigate("/");
      return;
    }
    checkRoomAvailability();
  }, [selectedDay, selectedTime, isManual]);

  const checkRoomAvailability = async () => {
    try {
      setLoading(true);
      const roomsRes = await axios.get("http://localhost:5000/api/classrooms/all");
      const dbRooms = Array.isArray(roomsRes.data) ? roomsRes.data : [];

      const roomStatusPromises = dbRooms.map(async (room) => {
        try {
          let url = `http://localhost:5000/api/classrooms/search?room=${room.room}`;
          if (isManual) url += `&day=${selectedDay}&time=${selectedTime}`;

          const response = await axios.get(url);

          let finalStatus = "FREE";
          if (response.data.isOutsideHours) finalStatus = "ALL FREE";
          else if (response.data.status === "Occupied") finalStatus = "OCCUPIED";

          return {
            room: room.room,
            type: room.type,
            block: room.block || "General",
            status: finalStatus,
            currentLecture: response.data.subject || null,
            faculty: response.data.faculty || null,
          };
        } catch {
          return {
            room: room.room,
            type: room.type,
            block: room.block || "General",
            status: "FREE",
          };
        }
      });

      setRooms(await Promise.all(roomStatusPromises));
      setLoading(false);
    } catch {
      setRooms([]);
      setLoading(false);
    }
  };

  const filteredRooms = rooms.filter((room) => {
    const matchesSearch = room.room.toLowerCase().includes(search.toLowerCase());
    const matchesBlock = filterBlock === "All" || room.block === filterBlock;
    const matchesType = filterType === "All" || room.type === filterType;
    return matchesSearch && matchesBlock && matchesType;
  });

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="student-layout">
      {/* Sidebar */}
      <aside className="student-sidebar">
        <h2 className="student-logo">SmartClass</h2>
        <nav className="student-menu">
          <Link to="/student-dashboard">Dashboard</Link>
          <Link to="/view-timetable">View Timetable</Link>
          <Link to="/free-room-finder" className="active">
            Free Room Finder
          </Link>
          <Link to="/student-report-issue">Report Issue</Link>
          <button onClick={handleLogout} className="logout-link">
            Logout
          </button>
        </nav>
      </aside>

      {/* Main */}
      <main className="student-main">
        <header className="student-header">
          <h1>🏫 Free Room Finder</h1>
          <p>Find free classrooms and labs instantly — real-time or manual</p>
        </header>

        {/* Controls */}
        <section className="finder-controls">
          <input
            type="text"
            placeholder="Search Room (B-204)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={filterBlock} onChange={(e) => setFilterBlock(e.target.value)}>
            <option value="All">All Blocks</option>
            <option value="Block A">Block A</option>
            <option value="Block B">Block B</option>
            <option value="Block C">Block C</option>
            <option value="General">General</option>
          </select>

          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="All">All Types</option>
            <option value="Classroom">Classroom</option>
            <option value="Lab">Lab</option>
          </select>

          <div className="manual-controls">
            <select disabled={!isManual} value={selectedDay} onChange={(e) => setSelectedDay(e.target.value)}>
              {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map(d => (
                <option key={d}>{d}</option>
              ))}
            </select>

            <input
              type="time"
              value={selectedTime}
              disabled={!isManual}
              onChange={(e) => setSelectedTime(e.target.value)}
            />

            <button
              className={`mode-toggle ${isManual ? "active" : ""}`}
              onClick={() => setIsManual(!isManual)}
            >
              {isManual ? "Manual Mode" : "Real-Time"}
            </button>
          </div>

          <button className="refresh-btn" onClick={checkRoomAvailability} disabled={loading}>
            {loading ? "Checking..." : "🔄 Refresh"}
          </button>
        </section>

        {/* Table */}
        <section className="finder-card">
          <h2>📌 Room Status</h2>

          {loading ? (
            <div className="loading">Checking room availability...</div>
          ) : (
            <div className="table-wrapper">
              <table className="room-table">
                <thead>
                  <tr>
                    <th>Room</th>
                    <th>Type</th>
                    <th>Block</th>
                    <th>Status</th>
                    <th>Lecture</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRooms.length ? (
                    filteredRooms.map((room, i) => (
                      <tr key={i}>
                        <td>{room.room}</td>
                        <td>{room.type}</td>
                        <td>{room.block}</td>
                        <td>
                          <span className={`status ${room.status.toLowerCase().replace(" ", "-")}`}>
                            {room.status}
                          </span>
                        </td>
                        <td>
                          {room.status === "OCCUPIED" ? (
                            <>
                              <strong>{room.currentLecture}</strong><br />
                              <small>{room.faculty}</small>
                            </>
                          ) : "-"}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="no-data">❌ No Rooms Found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default FreeRoomFinder;
