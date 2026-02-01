const key = "92c94edd638a47f6b4e185539260102";

async function getWeather() {
  const city = document.getElementById("city").value;

  const res = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=${key}&q=${city}&days=2`
  );

  const data = await res.json();

  const cond = data.current.condition.text.toLowerCase();
  const isDay = data.current.is_day;

  renderSky(cond, isDay);

  document.getElementById("info").innerHTML =
    `${data.location.name}<br>
     ${data.current.temp_c}°C<br>
     ${data.current.condition.text}<br>
     Tomorrow: ${data.forecast.forecastday[1].day.condition.text}`;
}

function renderSky(cond, isDay) {
  const sky = document.getElementById("sky");

  sky.className = "sky " + (isDay ? "day" : "night");

  document.querySelector(".sun").style.opacity =
    isDay ? 1 : 0;

  document.querySelector(".moon").style.opacity =
    isDay ? 0 : 1;

  document.querySelector(".stars").style.opacity =
    isDay ? 0 : 1;

  document.querySelector(".clouds").style.opacity =
    cond.includes("cloud") ? 1 : 0;

  document.querySelector(".rain").style.opacity =
    cond.includes("rain") ? 1 : 0;

  document.querySelector(".snow").style.opacity =
    cond.includes("snow") ? 1 : 0;
}

/* CLOCK */

function clock() {
  document.getElementById("clock").innerText =
    new Date().toLocaleTimeString();
}

setInterval(clock, 1000);
clock();
