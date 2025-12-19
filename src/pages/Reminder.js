import React, { useEffect, useState } from "react";

function Reminder() {
  const [time, setTime] = useState(60);

  useEffect(() => {
    const reminder = setInterval(() => {
      alert("💧 Time to drink water!");
    }, time * 60000);

    return () => clearInterval(reminder);
  }, [time]);

  return (
    <div className="container">
      <h2>⏰ Reminder Settings</h2>
      <input type="number" value={time} onChange={(e) => setTime(e.target.value)} />
      <p>Reminder every {time} minutes</p>
    </div>
  );
}

export default Reminder;
