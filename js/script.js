// Note: this API key is included in client-side code for this static demo.
// For production, move the key to a backend/proxy to avoid exposing it publicly.
const API_KEY = "9f8033a091a04a4e8af102211261706";
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const errorMessage = document.getElementById("error");
const forecastContainer = document.querySelector(".forecast-container");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const weatherIcon = document.getElementById("weatherIcon");

async function getWeather(city = "Karachi") {
  const query = city.trim() || "Karachi";
  errorMessage.style.display = "none";
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(query)}&days=7&aqi=no&alerts=no`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    renderCurrentWeather(data);
    renderForecast(data.forecast.forecastday);
  } catch (error) {
    showError("Unable to find weather for that city. Please try another city.");
    console.error(error);
  }
}

function renderCurrentWeather(data) {
  const iconUrl = data.current.condition.icon.startsWith("//")
    ? `https:${data.current.condition.icon}`
    : data.current.condition.icon;

  weatherIcon.src = iconUrl;
  weatherIcon.alt = data.current.condition.text;

  document.getElementById("city").innerText = `${data.location.name}, ${data.location.country}`;
  document.getElementById("temp").innerText = `${Math.round(data.current.temp_c)}°C`;
  document.getElementById("description").innerText = data.current.condition.text;
  document.getElementById("humidity").innerText = `${data.current.humidity}%`;
  document.getElementById("wind").innerText = `${Math.round(data.current.wind_kph)} km/h`;
  document.getElementById("pressure").innerText = `${data.current.pressure_mb} hPa`;
  document.getElementById("visibility").innerText = `${data.current.vis_km} km`;
}

function renderForecast(days) {
  forecastContainer.innerHTML = days
    .map((day) => {
      const date = new Date(day.date);
      const weekday = date.toLocaleDateString("en-US", { weekday: "short" });
      const iconUrl = day.day.condition.icon.startsWith("//")
        ? `https:${day.day.condition.icon}`
        : day.day.condition.icon;
      return `
        <div class="forecast-card">
          <p>${weekday}</p>
          <img src="${iconUrl}" alt="${day.day.condition.text}" />
          <h3>${Math.round(day.day.maxtemp_c)}° / ${Math.round(day.day.mintemp_c)}°</h3>
          <p>${day.day.condition.text}</p>
        </div>
      `;
    })
    .join("");
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
}

searchBtn.addEventListener("click", () => getWeather(cityInput.value));
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getWeather(cityInput.value);
  }
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  themeIcon.classList.toggle("fa-moon");
  themeIcon.classList.toggle("fa-sun");
});

window.addEventListener("DOMContentLoaded", () => {
  getWeather();
});
