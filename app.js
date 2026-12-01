// FoodTime predictor
// This JavaScript reproduces the trained Linear Regression + preprocessing
// from the ICT336 notebook using the project's 80/20 split (random_state=42).

const MODEL = {
  intercept: 59.68179559983441,
  numeric: {
    Distance_km: { mean: 10.10055, scale: 5.72232033, coef: 17.19020747, median: 10.22 },
    Preparation_Time_min: { mean: 17.08375, scale: 7.22300048, coef: 7.02256816, median: 17 },
    Courier_Experience_yrs: { mean: 4.61875, scale: 2.90101679, coef: -1.98160656, median: 5 }
  },
  categorical: {
    Weather: {
      Clear: -4.24339933, Foggy: 1.46080149, Rainy: 0.38183379,
      Snowy: 5.03847164, Windy: -2.63770758
    },
    Traffic_Level: { High: 5.41878791, Low: -5.26080237, Medium: -0.15798555 },
    Time_of_Day: {
      Afternoon: 0.12486763, Evening: 1.12023615,
      Morning: -0.06556648, Night: -1.17953731
    },
    Vehicle_Type: { Bike: 0.08841961, Car: 0.68599589, Scooter: -0.77441549 }
  }
};

function predict(input) {
  let result = MODEL.intercept;

  for (const [key, spec] of Object.entries(MODEL.numeric)) {
    const value = Number.isFinite(Number(input[key])) ? Number(input[key]) : spec.median;
    result += ((value - spec.mean) / spec.scale) * spec.coef;
  }

  result += MODEL.categorical.Weather[input.Weather] ?? 0;
  result += MODEL.categorical.Traffic_Level[input.Traffic_Level] ?? 0;
  result += MODEL.categorical.Time_of_Day[input.Time_of_Day] ?? 0;
  result += MODEL.categorical.Vehicle_Type[input.Vehicle_Type] ?? 0;

  return Math.max(1, Math.round(result));
}

const form = document.getElementById("predictionForm");
const resultCard = document.getElementById("result");
const errorBox = document.getElementById("errorBox");
const minutesEl = document.getElementById("minutes");
const messageEl = document.getElementById("resultMessage");
const summaryEl = document.getElementById("summary");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorBox.hidden = true;

  const input = {
    Distance_km: Number(document.getElementById("distance").value),
    Preparation_Time_min: Number(document.getElementById("prep").value),
    Courier_Experience_yrs: Number(document.getElementById("experience").value),
    Weather: document.getElementById("weather").value,
    Traffic_Level: document.getElementById("traffic").value,
    Time_of_Day: document.getElementById("timeOfDay").value,
    Vehicle_Type: document.getElementById("vehicle").value
  };

  if (!Number.isFinite(input.Distance_km) || input.Distance_km <= 0 ||
      !Number.isFinite(input.Preparation_Time_min) || input.Preparation_Time_min <= 0 ||
      !Number.isFinite(input.Courier_Experience_yrs) || input.Courier_Experience_yrs < 0 ||
      !input.Weather || !input.Traffic_Level || !input.Time_of_Day || !input.Vehicle_Type) {
    errorBox.textContent = "Please complete all fields with valid values.";
    errorBox.hidden = false;
    return;
  }

  const prediction = predict(input);
  minutesEl.textContent = prediction;

  let trafficMessage = "";
  if (input.Traffic_Level === "High") {
    trafficMessage = " High traffic can make the prediction less accurate, so please treat this result as an estimate.";
  } else {
    trafficMessage = " The result is an estimate based on the delivery conditions you entered.";
  }
  messageEl.textContent = trafficMessage;

  const items = [
    ["Distance", `${input.Distance_km.toFixed(2)} km`],
    ["Preparation", `${input.Preparation_Time_min} min`],
    ["Traffic", input.Traffic_Level],
    ["Weather", input.Weather],
    ["Time", input.Time_of_Day],
    ["Vehicle", input.Vehicle_Type],
    ["Experience", `${input.Courier_Experience_yrs} yrs`]
  ];
  summaryEl.innerHTML = items.map(([label, value]) =>
    `<div class="summary-item"><small>${label}</small><b>${escapeHtml(value)}</b></div>`
  ).join("");

  resultCard.hidden = false;
  resultCard.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("resetBtn").addEventListener("click", () => {
  form.reset();
  resultCard.hidden = true;
  window.location.hash = "predict";
  document.getElementById("distance").focus();
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}
