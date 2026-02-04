const btn = document.querySelector(".btn");
const weight = document.querySelector(".weight");
const height = document.querySelector(".height");
const result = document.querySelector(".result");

btn.addEventListener("click", function () {
  w = weight.value;
  h = height.value;
  bmi = w / (h * h);
  if (bmi <= 18.5) {
    result.textContent = `Your BMI is ${bmi.toFixed(1)} You are Underweight`;
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    result.textContent = `Your BMI is ${bmi.toFixed(1)} You are Normal Weight`;
  } else if (bmi >= 25 && bmi <= 29.9) {
    result.textContent = `Your BMI is ${bmi.toFixed(1)} You are Overweight`;
  } else {
    result.textContent = `Your BMI is ${bmi.toFixed(1)} You are Obesity`;
  }
});
