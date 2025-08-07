import React, { useState, useEffect } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  const [light, setLight] = useState("red");
  const [isAuto, setIsAuto] = useState(true);
  const beep = new Audio("/beep.mp3");

  const playBeep = () => {
    beep.currentTime = 0;
    beep.play();
  };

  useEffect(() => {
    let interval;

    if (isAuto) {
      interval = setInterval(() => {
        setLight((prev) => {
          if (prev === "red") return "green";
          if (prev === "green") return "yellow";
          return "red";
        });
        playBeep(); // 🔔 play beep
      }, 2000);
    }

    return () => clearInterval(interval);
  }, [isAuto]);

  const handleManualChange = (color) => {
    setIsAuto(false);
    setLight(color);
    playBeep(); // 🔔 play beep
  };

  return (
    <div className="traffic-light-container">
      <div className="traffic-light">
        <div className={`light red ${light === "red" ? "active" : ""}`}></div>
        <div className={`light yellow ${light === "yellow" ? "active" : ""}`}></div>
        <div className={`light green ${light === "green" ? "active" : ""}`}></div>
      </div>

      <div className="buttons">
        <button onClick={() => setIsAuto(!isAuto)}>
          {isAuto ? "Stop Auto" : "Start Auto"}
        </button>
        <button onClick={() => handleManualChange("red")}>Red</button>
        <button onClick={() => handleManualChange("yellow")}>Yellow</button>
        <button onClick={() => handleManualChange("green")}>Green</button>
      </div>
    </div>
  );
}

export default TrafficLight;
