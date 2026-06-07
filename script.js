const city = document.getElementById("city");
const btn = document.getElementById("search-btn");
const weatherinfo = document.querySelector(".weather-info");

const apiKey = "23439d3c1595764c11fbbdca3dee0c2b";

// Returns a big emoji based on weather condition
function getWeatherEmoji(condition) {
    condition = condition.toLowerCase();
    if (condition.includes("clear")) return "☀️";
    if (condition.includes("cloud")) return "☁️";
    if (condition.includes("rain")) return "🌧️";
    if (condition.includes("drizzle")) return "🌦️";
    if (condition.includes("thunder")) return "⛈️";
    if (condition.includes("snow")) return "❄️";
    if (condition.includes("mist") || condition.includes("fog")) return "🌫️";
    if (condition.includes("haze")) return "🌁";
    return "🌡️";
}

btn.addEventListener("click", function () {
    const cityName = city.value.trim();

    if (cityName === "") {
        weatherinfo.innerHTML = `<p class="error-msg">⚠️ Please enter a city name.</p>`;
        return;
    }

    // Loading state
    weatherinfo.innerHTML = `<p class="placeholder-text" style="color: var(--muted); padding: 30px; font-size:13px; letter-spacing:1px;">⏳ Fetching weather...</p>`;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.cod === "404") {
                weatherinfo.innerHTML = `<p class="error-msg">❌ City not found. Check spelling and try again.</p>`;
            } else {
                const emoji = getWeatherEmoji(data.weather[0].description);
                const temp = Math.round(data.main.temp);
                const feelsLike = Math.round(data.main.feels_like);

                weatherinfo.innerHTML = `
                    <div class="weather-card">
                        <div class="weather-top">
                            <div>
                                <div class="city-name">${data.name}</div>
                                <div class="country-tag">${data.sys.country}</div>
                            </div>
                            <div class="weather-emoji">${emoji}</div>
                        </div>

                        <div class="temperature">${temp}°C</div>
                        <div class="description">${data.weather[0].description}</div>

                        <div class="divider"></div>

                        <div class="weather-stats">
                            <div class="stat-box">
                                <span class="stat-icon">💧</span>
                                <div class="stat-label">Humidity</div>
                                <div class="stat-value">${data.main.humidity}%</div>
                            </div>
                            <div class="stat-box">
                                <span class="stat-icon">💨</span>
                                <div class="stat-label">Wind</div>
                                <div class="stat-value">${data.wind.speed} m/s</div>
                            </div>
                            <div class="stat-box">
                                <span class="stat-icon">🌡️</span>
                                <div class="stat-label">Feels Like</div>
                                <div class="stat-value">${feelsLike}°C</div>
                            </div>
                            <div class="stat-box">
                                <span class="stat-icon">👁️</span>
                                <div class="stat-label">Visibility</div>
                                <div class="stat-value">${(data.visibility / 1000).toFixed(1)} km</div>
                            </div>
                        </div>
                    </div>
                `;
            }
        })
        .catch(function (error) {
            weatherinfo.innerHTML = `<p class="error-msg">⚠️ Something went wrong. Check your connection.</p>`;
            console.log(error);
        });
});

// Allow pressing Enter key to search
city.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        btn.click();
    }
});