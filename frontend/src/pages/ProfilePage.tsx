import { useAuthStore } from "../store/authStore";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const initials = `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`.toUpperCase();

  return (
    <section className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">{initials || "NU"}</div>
          <div>
            <h2 className="page-title">{user ? `${user.firstName} ${user.lastName}` : "Nexus User"}</h2>
            <p className="page-subtitle">{user?.email ?? user?.phoneNumber ?? "No contact info"}</p>
            <p className="page-subtitle">Joined May 2026</p>
          </div>
        </div>

        <div className="profile-section">
          <p className="detail-section-title">Account</p>
          <button type="button" className="btn-secondary">Change Password</button>
        </div>

        <div className="profile-section">
          <p className="detail-section-title">Danger Zone</p>
          <button type="button" className="btn-danger-text">Delete Account</button>
        </div>
      </div>
    </section>
  );
}
