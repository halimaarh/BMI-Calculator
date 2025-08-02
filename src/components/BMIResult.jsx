import React from 'react';

const getCategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 24.9) return 'Normal weight';
  if (bmi < 29.9) return 'Overweight';
  return 'Obese';
};

const BMIResult = ({ bmi }) => (
  <div className="result">
    <h2>Your BMI: {bmi}</h2>
    <p>Category: <strong>{getCategory(bmi)}</strong></p>
  </div>
);

export default BMIResult;