import "./styles.css";

const weatherForm = document.getElementById("weatherForm");
const weatherApp = document.getElementById("weatherApp");
const cityInput = document.getElementById("cityInput");
const cityName = document.getElementById("cityName");
const humidityDisplay = document.getElementById("humidityDisplay");
const tempDisplay = document.getElementById("tempDisplay");
const sky = document.getElementById("sky");
const invalid = document.getElementById("invalid");
const icon = document.getElementById("icon"); // <-- make sure this exists
const apiKey = "YOUR_OPENWEATHERMAP_API_KEY"; // <-- replace with your actual API key
 
weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    // OpenWeather uses "cod"
    if (!response.ok || Number(data.cod) !== 200) {
      throw new Error(data.message || "Request failed");
    }

    // clear error UI
    invalid.style.display = "none";
    invalid.innerText = "";

    const {
      main: { temp, humidity },
      weather: [{ description, id }],
    } = data;

    weatherApp.style.display = "grid";

    cityName.innerText = city;
    tempDisplay.innerText = `${((temp - 273.15) * 1.8 + 32).toFixed(0)}°F`;
    humidityDisplay.innerText = `Humidity: ${humidity}%`;
    sky.innerText = description;

    let iconCode = "";
    if (id >= 200 && id < 300) {
      iconCode = "⛈️";
      weatherApp.style.backgroundColor = "grey";
      weatherApp.style.color = "white";
    } else if (id >= 300 && id < 600) {
      iconCode = "🌧️";
      weatherApp.style.backgroundColor = "lightgrey";
      weatherApp.style.color = ""; // optional reset
    } else if (id >= 600 && id < 700) {
      iconCode = "❄️";
    } else if (id >= 700 && id < 800) {
      iconCode = "🌫️";
      weatherApp.style.backgroundImage =
        "linear-gradient(hsla(306, 1%, 86%, 1), hsla(306, 1%, 36%, 1))";
    } else if (id === 800) {
      iconCode = "🌞";
      weatherApp.style.backgroundColor = "skyblue";
    } else if (id >= 801 && id < 810) {
      iconCode = "🌥️";
      weatherApp.style.backgroundImage =
        "linear-gradient(skyblue 30%, rgb(245, 209, 4))";
    }

    icon.innerText = iconCode;
  } catch (err) {
    console.log(err);

    weatherApp.style.display = "none";
    invalid.innerText = `${err} Please enter a valid city name`;
    invalid.style.color = "red";
    invalid.style.fontWeight = "bold";
    invalid.style.display = "block";
  }
});
