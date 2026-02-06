function predictEnergy() {
  const data = {
    household_size: Number(document.getElementById("household_size").value),
    temperature: Number(document.getElementById("temperature").value),
    has_ac: Number(document.getElementById("has_ac").value),
    peak_usage: Number(document.getElementById("peak_usage").value)
  };

  const BASE_URL =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
      ? "http://127.0.0.1:5000"
      : "https://smart-energy-backend-cza0.onrender.com";

  fetch(`${BASE_URL}/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(result => {
      document.getElementById("result").innerText =
        "Predicted Energy Consumption: " +
        result.predicted_energy +
        " kWh";
    })
    .catch(err => {
      document.getElementById("result").innerText =
        "Backend error. Try again.";
      console.error(err);
    });
}