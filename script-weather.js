const API_KEY = "6a7d136351e0c6c3c209e09057f00ccc"; // 👈 OpenWeather API key daalo
const currWeatherEl = document.getElementById("currWeather");
const forecastEl = document.getElementById("forecast");
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

function getIcon(weatherMain){
  const map = {
    "Clear":"☀️",
    "Clouds":"☁️",
    "Rain":"🌧️",
    "Drizzle":"🌦️",
    "Thunderstorm":"⛈️",
    "Snow":"❄️",
    "Mist":"🌫️",
    "Fog":"🌫️"
  };
  return map[weatherMain] || "🌍";
}

async function fetchWeather(city){
  try{
    currWeatherEl.textContent = "⏳ Loading weather...";
    forecastEl.innerHTML = "";

    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`;
    const res = await fetch(url);
    if(!res.ok) throw new Error("City not found");
    const data = await res.json();

    // Current weather
    const current = data.list[0];
    const icon = getIcon(current.weather[0].main);
    currWeatherEl.textContent = `${icon} ${data.city.name} — ${current.main.temp}°C, ${current.weather[0].description}, Humidity: ${current.main.humidity}%, Wind: ${current.wind.speed} km/h`;

    // Forecast (next 5 days @ 12:00)
    const days = {};
    data.list.forEach(item=>{
      if(item.dt_txt.includes("12:00:00")){
        const date = new Date(item.dt_txt);
        days[date.toDateString()] = item;
      }
    });

    Object.keys(days).slice(0,5).forEach(d=>{
      const item = days[d];
      const ic = getIcon(item.weather[0].main);
      const card = document.createElement("div");
      card.className = "day";
      card.innerHTML = `
        <strong>${d.split(" ")[0]}</strong>
        <div class="icon">${ic}</div>
        <div>${item.main.temp}°C</div>
        <small>${item.weather[0].description}</small>
      `;
      forecastEl.appendChild(card);
    });
  }catch(err){
    currWeatherEl.textContent = "❌ " + err.message;
  }
}

searchBtn.addEventListener("click", ()=>{
  const city = cityInput.value.trim();
  if(city) fetchWeather(city);
});
