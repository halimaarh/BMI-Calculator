import React, { useState } from "react";
import BMIResult from "./BMIResult";

const BMIForm = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [unit, setUnit] = useState("metric");
  const [bmi, setBmi] = useState(null);
  const [error, setError] = useState("");

  const calculateBMI = () => {
    let w = parseFloat(weight);
    let h = parseFloat(height);
    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      setError("Please enter valid weight and height.");
      return;
    }
    setError("");
    if (unit === "imperial") {
      h *= 0.0254;
      w *= 0.453592;
    } else {
      h /= 100;
    }
    const result = w / (h * h);
    setBmi(result.toFixed(1));
  };

  const reset = () => {
    setWeight("");
    setHeight("");
    setBmi(null);
    setError("");
  };

  return (
    <div className="form">
      <label>
        Weight ({unit === "metric" ? "kg" : "lbs"}):
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </label>
      <label>
        Height ({unit === "metric" ? "cm" : "inches"}):
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
      </label>
      <label>
        Unit:
        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="metric">Metric (kg/cm)</option>
          <option value="imperial">Imperial (lbs/inches)</option>
        </select>
      </label>
      <button onClick={calculateBMI}>Calculate</button>
      <button className="secondary" onClick={reset}>
        Reset
      </button>
      {error && <p className="error">{error}</p>}
      {bmi && <BMIResult bmi={bmi} />}
    </div>
  );
};

export default BMIForm;
