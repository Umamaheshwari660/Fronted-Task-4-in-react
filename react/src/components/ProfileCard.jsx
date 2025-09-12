import React, { useState } from "react";

function ProfileCard({ name, bio, image }) {
  const [showBio, setShowBio] = useState(false);

  return (
    <div className="profile-card">
      <img src={image} alt={name} className="profile-img" />
      <h2 className="profile-name">{name}</h2>

      <button
        className="toggle-btn"
        onClick={() => setShowBio(prev => !prev)}
        aria-pressed={showBio}
      >
        {showBio ? "Hide Bio" : "Show Bio"}
      </button>

      {showBio && <p className="profile-bio">{bio}</p>}
    </div>
  );
}

export default ProfileCard;

