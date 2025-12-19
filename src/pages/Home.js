import React from "react";

function Home() {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning ☀️" : hour < 18 ? "Good Afternoon 🌤️" : "Good Evening 🌙";

  return (
    <div className="container">
      <h1>{greeting}</h1>
      <h2>💧 Water Intake & Health Reminder</h2>
      <p>Track hydration, stay healthy, and build daily water habits.</p>
    </div>
  );
}

export default Home;
