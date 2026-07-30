import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import API from "../api/axios";
import toast from "react-hot-toast";

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    setLoading(true);
    try {
      // In a full app you'd have a PATCH /api/auth/profile endpoint.
      // Here we update the local context to demonstrate the pattern.
      updateUser(form);
      toast.success("Profile updated.");
      setEditing(false);
    } catch {
      toast.error("Update failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>My Profile</h1>
          <p>Manage your personal information</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 600 }}>
          <div className="card">
            <div className="card-body">
              {/* Avatar */}
              <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                <div
                  style={{
                    width: 80,
                    height: 80,
                    background: "var(--primary)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1rem",
                    fontSize: "2rem",
                    color: "white",
                    fontWeight: 700,
                  }}
                >
                  {user?.name?.[0]?.toUpperCase()}
                </div>
                <h3>{user?.name}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{user?.email}</p>
                <span className="badge badge-primary" style={{ marginTop: "0.5rem" }}>
                  {user?.role === "admin" ? "Admin" : "Member"}
                </span>
              </div>

              {/* Form */}
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={form.name}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  value={user?.email || ""}
                  disabled
                  style={{ background: "var(--light-gray)", cursor: "not-allowed" }}
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Not set"
                  disabled={!editing}
                />
              </div>

              {!editing ? (
                <button className="btn btn-primary btn-block" onClick={() => setEditing(true)}>
                  Edit Profile
                </button>
              ) : (
                <div style={{ display: "flex", gap: "1rem" }}>
                  <button className="btn btn-outline" onClick={() => setEditing(false)}>
                    Cancel
                  </button>
                  <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleSave} disabled={loading}>
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
