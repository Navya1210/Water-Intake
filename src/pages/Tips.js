import React from "react";

function Tips() {
  const tips = [
    "Drink water after waking up 🌅",
    "Hydration improves focus 🧠",
    "Drink water before meals 🍽️",
    "Carry a water bottle 🚰",
    "Drink more during workouts 🏃",
  ];

  return (
    <div className="container">
      <h2>💡 Health Tips</h2>
      <ul>
        {tips.map((tip, i) => (
          <li key={i}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}

export default Tips;
