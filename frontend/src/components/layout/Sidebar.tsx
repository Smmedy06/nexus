import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const navigate = useNavigate();
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const handleLogout = () => {
    clearAuth();
    onClose();
    navigate("/auth");
  };

  return (
    <>
      <button
        type="button"
        aria-label="Close navigation menu"
        className={`sidebar-overlay ${isOpen ? "show" : ""}`}
        onClick={onClose}
      />
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <button
          className="sidebar-close"
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
        >
          <X size={16} />
        </button>
      <div>
        <div className="logo">Nexus</div>
        <nav className="nav">
          <NavLink to="/contacts" className="nav-link" onClick={onClose}>
            Contacts
          </NavLink>
          <button className="nav-link" type="button">
            Favorites
          </button>
          <button className="nav-link" type="button">
            Tags
          </button>
        </nav>
      </div>
      <div className="sidebar-footer">
        <NavLink to="/profile" className="nav-link" onClick={onClose}>
          Profile
        </NavLink>
        <button className="nav-link" type="button" onClick={handleLogout}>
          Logout
        </button>
      </div>
      </aside>
    </>
  );
}
