import React, { useState, useEffect } from "react";
import "../css/Profile.css";

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    profilePic: null,
  });

  const [editing, setEditing] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("profileUser"));
    if (savedUser) {
      setUser(savedUser);
      setLoggedIn(true);
    }
  }, []);

  const saveUser = () => {
    localStorage.setItem("profileUser", JSON.stringify(user));
    localStorage.setItem("navbarProfileImg", user.profilePic || "");
    setEditing(false);
    setLoggedIn(true);
  };

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleProfilePic = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUser({ ...user, profilePic: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const logout = () => {
    localStorage.removeItem("profileUser");
    localStorage.removeItem("navbarProfileImg");
    setUser({ name: "", email: "", phone: "", profilePic: null });
    setLoggedIn(false);
    setEditing(false);
  };

  return (
    <div className="profile-page">

      {/* BACKGROUND OVERLAY CONTAINER */}
      <div className="profile-overlay">

        {!loggedIn ? (
          <div className="profile-card glass">

            <h2>Create Your Account</h2>

            <input type="text" name="name" placeholder="Full Name" onChange={handleChange} />
            <input type="email" name="email" placeholder="Email Address" onChange={handleChange} />
            <input type="tel" name="phone" placeholder="Phone Number" onChange={handleChange} />
            <input type="file" onChange={handleProfilePic} />

            <button className="btn primary" onClick={saveUser}>
              Save Profile
            </button>

          </div>
        ) : (
          <div className="profile-card glass">

            <div className="profile-top">
              <div className="profile-pic">
                {user.profilePic ? (
                  <img src={user.profilePic} alt="profile" />
                ) : (
                  <div className="placeholder">👤</div>
                )}
              </div>

              <h2>{user.name}</h2>
            </div>

            {editing ? (
              <div className="profile-form">

                <input name="name" value={user.name} onChange={handleChange} />
                <input name="email" value={user.email} onChange={handleChange} />
                <input name="phone" value={user.phone} onChange={handleChange} />
                <input type="file" onChange={handleProfilePic} />

                <button className="btn primary" onClick={saveUser}>
                  Save Changes
                </button>

                <button className="btn secondary" onClick={() => setEditing(false)}>
                  Cancel
                </button>

              </div>
            ) : (
              <div className="profile-info">

                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Phone:</strong> {user.phone}</p>

                <button className="btn primary" onClick={() => setEditing(true)}>
                  Edit Profile
                </button>

                <button className="btn danger" onClick={logout}>
                  Logout
                </button>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};

export default Profile;