import React from "react";

function Profile() {
  return (
    <div className="container">
      <h2>👤 Profile</h2>
      <p>User: Demo User</p>
      <p>Daily Goal: {localStorage.getItem("goal")} ml</p>
      <p>Today Intake: {localStorage.getItem("intake")} ml</p>
    </div>
  );
}

export default Profile;
