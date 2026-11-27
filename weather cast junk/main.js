const weatherConditions = {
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

const cities = ["vilnius", "kaunas", "klaipeda","šiauliai", "panevėžys", "alytus"]

const API = "https://api.meteo.lt/v1"
const places = "/places/"
const forecastsType = "/forecasts/long-term"

const now = new Date();
let cachedData = {}

function createElement(type, classname, textContent, container) {
    const element = document.createElement(type)
    element.className = classname
    element.textContent = textContent
    container.append(element)

    return element
}

function createWeatherCard(data) {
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
    

    // elements
    const container = document.getElementById("weather-container")

    const weatherCard = document.createElement("button")
    weatherCard.className = "weather-card"

    createElement("h3", "city", cityName, weatherCard)
    createElement("p", "temperature", "Temperature: ".concat(temperature).concat("°C"), weatherCard)
    createElement("p", "feelsLikeTemperature", "Temperature feels like: ".concat(feelsLikeTemperature).concat("°C"), weatherCard)
    const conditionElement = createElement("h3", "condition", "Oro sąlygos:", weatherCard)
    createElement("span", "emoji", weatherConditions[conditionCode].emoji, conditionElement)

    container.append(weatherCard)
}

const getData = async(city) => {
    const URL = API.concat(places).concat(city).concat(forecastsType)
    const result = await fetch(URL)

    if (result.ok == true){
        const data = await result.json()
        console.log(data);
        
        const weatherCard = createWeatherCard(data)
    }
}

cities.forEach(city => {
    getData(city)
});