import React, { useState } from "react";

function Intake() {
  const [amount, setAmount] = useState("");

  const addIntake = () => {
    fetch("http://localhost:5000/api/intake/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    });

    setAmount("");
  };

  return (
    <div className="container">
      <h2>💧 Add Water Intake</h2>

      <input
        type="number"
        placeholder="Enter ml"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={addIntake}>Add</button>
    </div>
  );
}

export default Intake;
