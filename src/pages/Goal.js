import React, { useState } from "react";

function Goal() {
  const [weight, setWeight] = useState("");
  const [activity, setActivity] = useState("low");
  const [weather, setWeather] = useState("normal");
  const [sleep, setSleep] = useState("");
  const [goal, setGoal] = useState(null);
  const [reason, setReason] = useState("");

  const calculateGoal = () => {
    if (!weight || !sleep) return;

    let baseGoal = weight * 35;
    let explanation = [];

    if (activity === "high") {
      baseGoal += 500;
      explanation.push("high physical activity");
    }

    if (weather === "hot") {
      baseGoal += 300;
      explanation.push("hot weather");
    }

    if (sleep < 6) {
      baseGoal += 200;
      explanation.push("low sleep");
    }

    setGoal(baseGoal);
    setReason(explanation.join(", ") || "normal conditions");

    localStorage.setItem("goal", baseGoal);
  };

  return (
    <div className="container">
      <h2>🎯 Adaptive Hydration Goal Planner</h2>

      <input
        type="number"
        placeholder="Enter weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <label>Physical Activity Level</label>
      <select value={activity} onChange={(e) => setActivity(e.target.value)}>
        <option value="low">Low</option>
        <option value="moderate">Moderate</option>
        <option value="high">High</option>
      </select>

      <label>Weather Condition</label>
      <select value={weather} onChange={(e) => setWeather(e.target.value)}>
        <option value="normal">Normal</option>
        <option value="hot">Hot</option>
      </select>

      <input
        type="number"
        placeholder="Sleep duration (hours)"
        value={sleep}
        onChange={(e) => setSleep(e.target.value)}
      />

      <button onClick={calculateGoal}>Calculate Daily Goal</button>

      {goal && (
        <div className="suggestion-box">
          <h3>✅ Your Recommended Goal</h3>
          <p><strong>{goal} ml/day</strong></p>
          <p>Reason: {reason}</p>
        </div>
      )}
    </div>
  );
}

export default Goal;
