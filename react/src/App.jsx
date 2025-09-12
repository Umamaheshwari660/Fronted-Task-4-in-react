import React from "react";
import ProfileCard from "./components/ProfileCard";
import profileImg from "./assets/React-Developer.jpg"; // make sure this file exists

function App() {
  return (
    <div className="app-container">
      <h1>Profile Card React App</h1>

      <ProfileCard
        name="UMA MAHESHWARI"
        bio="Fronted Developer in React "
        image={profileImg}
      />
    </div>
  );
}

export default App;

