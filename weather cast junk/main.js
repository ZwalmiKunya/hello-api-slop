const weatherConditions = { // i am extremely lazy go go grok make this slop table
  clear: {
    text: "giedra",
    emoji: "☀️"
  },
  "partly-cloudy": {
    text: "mažai debesuota",
    emoji: "🌤️"
  },
  "cloudy-with-sunny-intervals": {
    text: "debesuota su pragiedruliais",
    emoji: "🌥️"
  },
  cloudy: {
    text: "debesuota",
    emoji: "☁️"
  },
  "light-rain": {
    text: "nedidelis lietus",
    emoji: "🌦️"
  },
  rain: {
    text: "lietus",
    emoji: "🌧️"
  },
  "heavy-rain": {
    text: "smarkus lietus",
    emoji: "🌧️"
  },
  thunder: {
    text: "perkūnija",
    emoji: "⚡"
  },
  "isolated-thunderstorms": {
    text: "trumpas lietus su perkūnija",
    emoji: "🌦️"
  },
  thunderstorms: {
    text: "lietus su perkūnija",
    emoji: "⛈️"
  },
  "heavy-rain-with-thunderstorms": {
    text: "smarkus lietus su perkūnija",
    emoji: "⛈️"
  },
  "light-sleet": {
    text: "nedidelė šlapdriba",
    emoji: "🌨️"
  },
  sleet: {
    text: "šlapdriba",
    emoji: "🌨️"
  },
  "freezing-rain": {
    text: "lijundra",
    emoji: "🌧️"
  },
  hail: {
    text: "kruša",
    emoji: "🧊"
  },
  "light-snow": {
    text: "nedidelis sniegas",
    emoji: "🌨️"
  },
  snow: {
    text: "sniegas",
    emoji: "❄️"
  },
  "heavy-snow": {
    text: "smarkus sniegas",
    emoji: "🌨️"
  },
  fog: {
    text: "rūkas",
    emoji: "🌫️"
  },
  null: {
    text: "oro sąlygos nenustatytos",
    emoji: "❓"
  }
};

const storageCode = "lasrplarpsahur_weather"
const API = "https://api.meteo.lt/v1"
const places = "/places/"
const forecastsType = "/forecasts/long-term"

const now = new Date();
const weekdays = ["Monday","Tuesday","Wednesday","Thurdsay","Friday","Saturday","Sunday"]
const cities = ["vilnius", "kaunas", "klaipėda", "šiauliai", "panevėžys", "alytus"]
let savedCities = JSON.parse(localStorage.getItem(storageCode)) || []
let selectedCity = null
let selectedDay = 0

function updateLocalStorage() {
  localStorage.setItem(storageCode, JSON.stringify(savedCities))
}
function cityExists(cityName) {
  return (cities.includes(cityName)) || (savedCities.includes(cityName))
}

function createElement(type, classname, textContent, container) {
    const element = document.createElement(type)
    element.className = classname
    element.textContent = textContent
    container.append(element)

    return element
}

function getUTC(utc) {
  return utc.replace(" ", "T") + "Z"
}


function displayWeekDays(data) {
  const weekdays = data.forecastTimestamps.filter(item => {
    const day = new Date(getUTC(item.forecastTimeUtc)).getDay();
    return day !== 0 && day !== 6;
  });

      document.getElementById("weekdays").innerHTML =

        weekdays.map((day, i) => {
            return `
                <div class="weekday ${selectedDay === i ? 'active' : ''}"
                     onclick="displayHourly(data)">

                    <div class="weekday-name">${day}</div>

                    <div class="weekday-icon">
                        ${weatherConditions[day.conditionCode].emoji}
                    </div>

                    <div class="weekday-temp">
                        ${day.airTemperature}°C
                    </div>

                </div>
            `;
        }).join("");
}


function displayHourly(data) {
  document.getElementById("hourlyForecast").innerHTML =
    data.forecastTimestamps.map((hour, _) => {
      const utc = getUTC(hour.forecastTimeUtc);
      const date = new Date(utc);
      return `
        <div class="hour">
        <div class="hour-time">${date.getHours()+":00"}</div>
        <div class="hour-icon">${weatherConditions[hour.conditionCode].emoji}</div>
        <div class="hour-temp">${hour.airTemperature}°</div>
      </div>
    `;
  }).join("");
}

function selectCity(cityData, data, data2) { // go go ai bs
    selectedCity = data.name;
    selectedDay = 0;

    document.getElementById("cityTitle").textContent   = cityData.name + ", Lithuania";
    document.getElementById("temperature").textContent = data.airTemperature + "°C";
    document.getElementById("condition").textContent   = weatherConditions[data.conditionCode].text;
    document.getElementById("weatherIcon").textContent = weatherConditions[data.conditionCode].emoji;
    document.getElementById("feels").textContent       = "🌡 Feels like: " + data.feelsLikeTemperature + "°C";
    document.getElementById("humidity").textContent    = "💧 Humidity: " + data.relativeHumidity + "%";
    document.getElementById("wind").textContent        = "💨 Wind: " + data.windSpeed + " km/h";

    // displayWeekDays(data2);
    displayHourly(data2);
}

function createWeatherCard(data, cName) {
    // variables
    const cityData = data.place
    const cityName = cityData.name
    const forecastStamps = data.forecastTimestamps
    
    const futureTables = forecastStamps
    .filter(table => new Date(table.forecastTimeUtc) >= now)
    .sort((a, b) =>
        new Date(a.forecastTimeUtc) - new Date(b.forecastTimeUtc)
    );
    
    const newData = futureTables[0];
    const conditionCode = newData.conditionCode
    const temperature = newData.airTemperature
    const feelsLikeTemperature = newData.feelsLikeTemperature
    
    const container = document.getElementById("weather-container")
    const weatherCard = document.createElement("button")
    weatherCard.className = "weather-card"

    createElement("h3", "city", cityName, weatherCard)
    createElement("p", "temperature", "Temperature: ".concat(temperature).concat("°C"), weatherCard)
    createElement("p", "feelsLikeTemperature", "Temperature feels like: ".concat(feelsLikeTemperature).concat("°C"), weatherCard)
    createElement("span", "emoji", weatherConditions[conditionCode].emoji, weatherCard)

    const c = document.createElement("div")
    weatherCard.append(c)
    c.className = "dude"

    if (!cities.includes(cName.toLowerCase())){
      const del = createElement("button", "delCityButton", "X", weatherCard)
      del.addEventListener("click", () => {
        weatherCard.remove()
        savedCities = savedCities.filter(city => city !== cName);
        updateLocalStorage()

        if (selectedCity == cName) {
          selectCity = null
          selectedDay = 0
        }
      })
    }
    
    weatherCard.addEventListener("click", () => {
      setTimeout(() => {
        if (!cityExists(cName)) {return}
        selectCity(cityData, newData, data)
      }, 100);
    })
    container.append(weatherCard)
}

const getData = async(cityName) => {
    const URL = API.concat(places).concat(cityName).concat(forecastsType)
    const result = await fetch(URL)

    if (result.ok == true){
        const data = await result.json()
        console.log(data);

        const weatherCard = createWeatherCard(data,cityName)
        return true
    }
}



const box = document.getElementById("customCityName")
const addCityButton = document.getElementById("btn-submit")

function attemptToAddCity() {
   const cityName = box.value

   if (!cityName) {console.log("NO CITY"); return}
   if (cityExists(cityName.toLowerCase())) { console.log("CITY ALREADY EXISTS"); return}

   const success = getData(cityName)
   if (success) {savedCities.push(cityName)}

   updateLocalStorage()
}

addCityButton.addEventListener("click", () => {
  attemptToAddCity()
})



function load() {
  cities.forEach(city => {
    getData(city)
  });
  savedCities.forEach(city => {
    getData(city)
  });
}

load()
