import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/dashboard.css";

import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const [user, setUser] = useState(storedUser);
  const [editMode, setEditMode] = useState(false);

  if (!user) {
    navigate("/login");
    return null;
  }

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const saveProfile = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) =>
      u.email === user.email ? user : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    setEditMode(false);
  };

  return (
  <div className="dashboard-layout">
    <Sidebar
      onEdit={() => setEditMode(true)}
      onLogout={logout}
    />

    <div className="dashboard-main">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h2>My Profile</h2>
          <p>Manage your account details</p>
        </div>

        {!editMode ? (
          <>
            <div className="profile-row">
              <span>First Name</span>
              <span>{user.fname}</span>
            </div>

            <div className="profile-row">
              <span>Last Name</span>
              <span>{user.lname}</span>
            </div>

            <div className="profile-row">
              <span>Email</span>
              <span>{user.email}</span>
            </div>
          </>
        ) : (
          <>
            <input
              className="input"
              name="firstName"
              value={user.fname}
              onChange={handleChange}
            />

            <input
              className="input"
              name="lastName"
              value={user.lname}
              onChange={handleChange}
            />

            <button className="btn-primary" onClick={saveProfile}>
              Save Changes
            </button>

            <button
              className="btn-secondary"
              onClick={() => setEditMode(false)}
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  </div>
);

}
