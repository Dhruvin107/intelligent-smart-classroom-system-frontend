import React, { useEffect, useState } from "react";
import "../../styles/faculty/SearchClassroom.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const SearchClassroom = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    const user = localStorage.getItem("user");
    if (!user || userRole !== "Faculty") {
      navigate("/");
      return;
    }
    fetchAllRoomsStatus();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/");
  };

  const fetchAllRoomsStatus = async () => {
    try {
      setLoading(true);
      const roomsRes = await axios.get("http://localhost:5000/api/classrooms/all");
      const dbRooms = Array.isArray(roomsRes.data) ? roomsRes.data : [];

      const roomStatusPromises = dbRooms.map(async (room) => {
        try {
          const response = await axios.get(
            `http://localhost:5000/api/classrooms/search?room=${room.room}`
          );

          return {
            room: room.room,
            type: room.type,
            status: response.data.status === "Occupied" ? "Occupied" : "Available",
            subject: response.data.subject || null,
            faculty: response.data.faculty || null,
          };
        } catch {
          return {
            room: room.room,
            type: room.type,
            status: "Available",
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

  const filteredRooms = rooms.filter((room) =>
    room.room.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="faculty-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">SmartClass</h2>

        <nav className="menu">
          <Link to="/faculty-dashboard">Dashboard</Link>
          <Link to="/my-timetable">My Timetable</Link>
          <Link to="/report-issue">Report Issue</Link>
          <Link to="/search-classroom" className="active">
            Search Classroom
          </Link>
          <Link to="/profile">Profile</Link>
        </nav>

        <button onClick={handleLogout} className="logout-btn-side">
          Logout
        </button>
      </aside>

      {/* Main */}
      <main className="faculty-main">
        <header className="faculty-header">
          <h1>🔍 Search Classroom</h1>
          <p>Check real-time lecture details for all classrooms and labs</p>
        </header>

        {/* Search Controls */}
        <section className="search-controls-v2">
          <div className="control-group">
            <label>Room Number</label>
            <input
              type="text"
              placeholder="B-204, Lab-2"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button
            className="mode-btn auto"
            onClick={fetchAllRoomsStatus}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "🔄 Refresh"}
          </button>
        </section>

        {/* Room Grid */}
        <section className="room-grid">
          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Fetching classroom statuses...</p>
            </div>
          ) : filteredRooms.length > 0 ? (
            filteredRooms.map((room, index) => (
              <div
                key={index}
                className={`room-card-v2 ${
                  room.status === "Available" ? "available" : "occupied"
                }`}
              >
                <div className="room-header-v2">
                  <h3>{room.room}</h3>
                  <span className="room-type-tag">{room.type}</span>
                </div>

                <span
                  className={`status-pill ${
                    room.status === "Available" ? "available" : "occupied"
                  }`}
                >
                  {room.status === "Available" ? "FREE" : "OCCUPIED"}
                </span>

                {room.status === "Occupied" ? (
                  <div className="occupied-info-v2">
                    <p><strong>Class:</strong> {room.subject}</p>
                    <p><strong>Faculty:</strong> {room.faculty}</p>
                  </div>
                ) : (
                  <p className="available-msg">Classroom is currently available</p>
                )}
              </div>
            ))
          ) : (
            <div className="no-data-v2">❌ No rooms found</div>
          )}
        </section>
      </main>
    </div>
  );
};

export default SearchClassroom;
