import React, { useState, useEffect } from "react";

function Dashboard() {
  /* SMART GOAL STATES */
  const [weight, setWeight] = useState("");
  const [category, setCategory] = useState("normal");
  const [hotWeather, setHotWeather] = useState(false);
  const [goal, setGoal] = useState(2000);

  /*  WATER INTAKE */
  const [intake, setIntake] = useState(
    Number(localStorage.getItem("intake")) || 0
  );
  const [amount, setAmount] = useState("");

  /*  IDEA 1  */
  const [exercise, setExercise] = useState(false);
  const [coffee, setCoffee] = useState(false);

  /* IDEA 4  */
  const [source, setSource] = useState("water");

  /*  IDEA 3  */
  const [lastDrinkTime, setLastDrinkTime] = useState(Date.now());
  const [alert, setAlert] = useState("");

  /*  LOAD GOAL FROM BACKEND  */
  useEffect(() => {
    fetch("http://localhost:5000/api/goals/latest")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.dailyGoal) {
          setGoal(data.dailyGoal);
        }
      })
      .catch(() => {
        console.log("Backend not connected, using local goal");
      });
  }, []);

  /*  SAVE INTAKE  */
  useEffect(() => {
    localStorage.setItem("intake", intake);
  }, [intake]);

  /* MISSED WATER CHECK */
  useEffect(() => {
    const interval = setInterval(() => {
      if (Date.now() - lastDrinkTime > 2 * 60 * 60 * 1000) {
        setAlert("⏰ You haven't logged water in 2 hours. Drink now!");
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [lastDrinkTime]);

  /*  SMART GOAL CALCULATION  */
  const calculateGoal = () => {
    if (!weight) return;

    let calculatedGoal = weight * 35;

    if (category === "gym" || category === "athlete") calculatedGoal += 500;
    if (category === "pregnant") calculatedGoal += 400;
    if (hotWeather) calculatedGoal += 300;

    setGoal(calculatedGoal);

    // SAVE GOAL TO BACKEND
    fetch("http://localhost:5000/api/goals/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        weight,
        activity: category,
        weather: hotWeather ? "hot" : "normal",
        sleep: 7,
        dailyGoal: calculatedGoal,
      }),
    });
  };

  /*  ADD WATER  */
  const addWater = () => {
    if (!amount) return;

    let added = Number(amount);

    if (source === "coffee") added *= 0.5;
    if (source === "juice") added *= 0.8;

    setIntake(intake + added);
    setLastDrinkTime(Date.now());
    setAlert("");
    setAmount("");

    // SAVE INTAKE TO BACKEND
    fetch("http://localhost:5000/api/intake/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: added }),
    });
  };

  /*  SMART HYDRATION RESULT  */
  const smartHydrationResult = () => {
    let score = 0;
    if (exercise) score++;
    if (hotWeather) score++;
    if (coffee) score++;

    return score >= 2
      ? "⚠️ Extra hydration needed today."
      : "✅ Normal hydration is sufficient.";
  };

  /*  HEALTH SCORE  */
  const healthScore = () => {
    const percent = (intake / goal) * 100;
    if (percent >= 100) return 10;
    if (percent >= 80) return 8;
    if (percent >= 60) return 6;
    if (percent >= 40) return 4;
    return 2;
  };

  return (
    <div className="container">
      <h2>💧 Smart Water Intake Dashboard</h2>

      {/* SMART GOAL  */}
      <div className="suggestion-box">
        <h4>🎯 Smart Goal Calculator</h4>

        <input
          type="number"
          placeholder="Enter weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="normal">Normal</option>
          <option value="gym">Gym Person</option>
          <option value="athlete">Athlete</option>
          <option value="pregnant">Pregnant Woman</option>
        </select>

        <label>
          <input
            type="checkbox"
            checked={hotWeather}
            onChange={(e) => setHotWeather(e.target.checked)}
          />{" "}
          Hot Weather
        </label>

        <button onClick={calculateGoal}>Calculate Goal</button>

        <p><strong>Daily Goal: {goal} ml</strong></p>
      </div>

      {/*  INTAKE  */}
      <h3>💦 Consumed: {Math.round(intake)} ml</h3>

      <input
        type="number"
        placeholder="Add water (ml)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <label>Source</label>
      <select value={source} onChange={(e) => setSource(e.target.value)}>
        <option value="water">🚰 Water</option>
        <option value="coconut">🥥 Coconut Water</option>
        <option value="juice">🧃 Juice</option>
        <option value="coffee">☕ Coffee</option>
      </select>

      <button onClick={addWater}>Add Intake</button>

      {alert && <p style={{ color: "red" }}>{alert}</p>}

      {/*  SMART HYDRATION CHECK  */}
      <div className="suggestion-box">
        <h4>🧠 Smart Hydration Check</h4>

        <label>
          <input type="checkbox" onChange={(e) => setExercise(e.target.checked)} />
          Exercised Today
        </label><br />

        <label>
          <input type="checkbox" onChange={(e) => setCoffee(e.target.checked)} />
          Too Much Coffee
        </label>

        <p><strong>{smartHydrationResult()}</strong></p>
      </div>

      {/*  HEALTH SCORE  */}
      <div className="suggestion-box">
        <h4>⭐ Daily Health Score</h4>
        <h2>{healthScore()} / 10</h2>
      </div>
    </div>
  );
}

export default Dashboard;
