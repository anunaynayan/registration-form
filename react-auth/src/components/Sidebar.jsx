export default function Sidebar({ onEdit, onLogout }) {
  return (
    <div className="sidebar">
      <h3 className="sidebar-title">My Account</h3>

      <button className="sidebar-btn" onClick={onEdit}>
        Edit Profile
      </button>

      <button className="sidebar-btn logout" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}
