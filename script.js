const apiKey = "4f6d9937dc83bb611f678a9c525293d2";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherBox = document.getElementById("weatherBox");
const errorBox = document.getElementById("error");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value.trim();

  if (city === "") {
    errorBox.innerText = "Please enter a city name";
    weatherBox.style.display = "none";
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    if (data.cod !== 200) {
      errorBox.innerText = "City not found";
      weatherBox.style.display = "none";
      return;
    }

    errorBox.innerText = "";
    weatherBox.style.display = "block";

    document.getElementById("temp").innerText =
      Math.round(data.main.temp) + "°C";
    document.getElementById("city").innerText = data.name;
    document.getElementById("desc").innerText =
      data.weather[0].description;
    document.getElementById("humidity").innerText =
      data.main.humidity + "%";
    document.getElementById("wind").innerText =
      data.wind.speed + " km/h";

  } catch (error) {
    errorBox.innerText = "Unable to fetch weather data";
    weatherBox.style.display = "none";
  }
}
