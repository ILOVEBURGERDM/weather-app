//SELECTOR SECTION
const todayDate = document.querySelector("#today-date");
const uvIndex = document.querySelector("#uv-index");
const cloudiness = document.querySelector("#cloudiness");
const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#wind-speed");

//LANDING PAGE SECTION
async function selectData() {
  const url =
    "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/Hanoi?unitGroup=us&include=days&key=759B4ZK4F6V68ZRPMMCLNGCEZ&contentType=json";

  async function getToday() {
    const res = await fetch(url);
    const data = await res.json();

    //DATE TIME
    const date = data.days[0].datetime;
    const day = new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      weekday: "short",
    });
    const paraDay = document.querySelector("#today-date");
    paraDay.textContent = day + ", " + date;
    paraDay.innerHTML = `<strong>${day}</strong>, ${date}`;

    //TEMPERATURE
    const temp = data.days[0].temp;
    const paraTemp = document.querySelector("#temperature");
    paraTemp.textContent = temp + "°C";

    //WEATHER CONDITION
    const condition = data.days[0].conditions;
    const paraCondition = document.querySelector("#weather-condition");
    paraCondition.textContent = condition;

    //UV INDEX
    const uv = data.days[0].uvindex;
    const paraUv = document.querySelector("#uv-index");
    paraUv.textContent = uv;

    //CLOUDINESS
    const cloud = data.days[0].cloudcover;
    const paraCloud = document.querySelector("#cloudiness");
    paraCloud.textContent = cloud + "%";

    //HUMIDITY
    const hum = data.days[0].humidity;
    const paraHum = document.querySelector("#humidity");
    paraHum.textContent = hum + "%";

    //WIND SPEED
    const wind = data.days[0].windspeed;
    const paraWind = document.querySelector("#wind-speed");
    paraWind.textContent = wind + " km/h";

    //WEATEHR ICON
    const icon = data.days[0].icon;
    const weatherIcon = document.querySelector("#today-icon");
    weatherIcon.src = `./weather-icons/${icon}.svg`;
  }

  async function getForecast() {
    const res = await fetch(url);
    const data = await res.json();

    //DATE TIME (TOMORROW)
    const dateTmr = data.days[1].datetime;
    const dayTmr = new Date(dateTmr + "T00:00:00").toLocaleDateString("en-US", {
      weekday: "short",
    });
    const paraDayTmr = document.querySelector("#fd-tmr p:nth-child(2)");
    paraDayTmr.textContent = dayTmr;
    paraDayTmr.style.fontWeight = "bold";

    const paraDateTmr = document.querySelector("#fd-tmr p:nth-child(3)");
    paraDateTmr.textContent = dateTmr;

    //DATE TIME (DAY AFTER TOMORROW)
    const dateAfterTmr = data.days[2].datetime;
    const dayAfterTmr = new Date(dateAfterTmr + "T00:00:00").toLocaleDateString(
      "en-US",
      {
        weekday: "short",
      },
    );
    const paraDayAfterTmr = document.querySelector(
      "#fd-after-tmr p:nth-child(2)",
    );
    paraDayAfterTmr.textContent = dayAfterTmr;
    paraDayAfterTmr.style.fontWeight = "bold";

    const paraDateAfterTmr = document.querySelector(
      "#fd-after-tmr p:nth-child(3)",
    );
    paraDateAfterTmr.textContent = dateAfterTmr;

    //TOMMOROW INFORMATION
    const tempMaxTmr = data.days[1].tempmax;
    document.querySelector("#max-temp-tmr").textContent =
      `Max: ${tempMaxTmr}°C`;
    const tempMinTmr = data.days[1].tempmin;
    document.querySelector("#min-temp-tmr").textContent =
      `Min: ${tempMinTmr}°C`;
    const rainChanceTmr = data.days[1].precipprob;
    document.querySelector("#rain-chance-tmr").textContent =
      `Chance: ${rainChanceTmr}%`;

    //DAY AFTER TOMORROW INFORMATION
    const tempMaxAfterTmr = data.days[2].tempmax;
    document.querySelector("#max-temp-after-tmr").textContent =
      `Max: ${tempMaxAfterTmr}°C`;
    const tempMinAfterTmr = data.days[2].tempmin;
    document.querySelector("#min-temp-after-tmr").textContent =
      `Min: ${tempMinAfterTmr}°C`;
    const rainChanceAfterTmr = data.days[2].precipprob;
    document.querySelector("#rain-chance-after-tmr").textContent =
      `Chance: ${rainChanceAfterTmr}%`;

    //ICONS FOR TOMORROW AND DAY AFTER TOMORROW
    const iconTmr = data.days[1].icon;
    const weatherIconTmr = document.querySelector("#weather-icon-tmr");
    weatherIconTmr.src = `./weather-icons/${iconTmr}.svg`;

    const iconAfterTmr = data.days[2].icon;
    const weatherIconAfterTmr = document.querySelector(
      "#weather-icon-after-tmr",
    );
    weatherIconAfterTmr.src = `./weather-icons/${iconAfterTmr}.svg`;
  }

  getForecast();
  getToday();
}

async function selectHourlyData() {
  const url =
    "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/Hanoi?unitGroup=us&include=days,hours&key=759B4ZK4F6V68ZRPMMCLNGCEZ&contentType=json";

  const res = await fetch(url);
  const data = await res.json();

  function getNext24Hours(data) {
    const nowHour = new Date().getHours(); // see the note below
    const todayHours = data.days[0].hours.slice(nowHour);
    const tomorrowHours = data.days[1].hours.slice(0, nowHour);
    return [...todayHours, ...tomorrowHours];
  }

  function formatHour(timeStr) {
    // "14:00:00" -> "2 PM"
    const hour = parseInt(timeStr.slice(0, 2), 10);
    const suffix = hour >= 12 ? "PM" : "AM";
    return `${hour % 12 || 12} ${suffix}`;
  }

  function renderHourly(hours) {
    const container = document.querySelector("#hourly");

    hours.forEach((hour) => {
      const card = document.createElement("div");
      card.classList.add("hour-card");

      const time = document.createElement("p");
      time.textContent = formatHour(hour.datetime);

      const temp = document.createElement("p");
      temp.textContent = `${Math.round(hour.temp)}°`;

      const icon = document.createElement("img");
      icon.src = `./weather-icons/${hour.icon}.svg`; // Placeholder for actual icon URL
      icon.alt = hour.conditions;

      card.append(time, icon, temp);
      container.append(card);
    });
  }

  renderHourly(getNext24Hours(data));
}

class WeatherUI {
  constructor() {
    /*SEARCH BAR*/
    this.searchInput = document.querySelector("#search-input");
    this.searchBtn = document.querySelector("#search-button");

    /*LEFT SIDE INFO*/
    this.city = document.querySelector("#city");
    this.todayDate = document.querySelector("#today-date");
    this.temperature = document.querySelector("#temperature");
    this.weatherCondition = document.querySelector("#weather-condition");
    this.uvIndex = document.querySelector("#uv-index");
    this.cloudiness = document.querySelector("#cloudiness");
    this.humidity = document.querySelector("#humidity");
    this.windSpeed = document.querySelector("#wind-speed");
    this.todayIcon = document.querySelector("#today-icon");
    this.hourly = document.querySelector("#hourly");
  }

  bindEvents() {
    this.searchBtn.addEventListener("click", () => {
      const city = this.searchInput.value.trim();
      this.url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(city)}?unitGroup=metric&include=days,hours&key=759B4ZK4F6V68ZRPMMCLNGCEZ&contentType=json`;
      this.createleft();
      this.createRight();
      this.createFuture();
    });
  }

  async createleft() {
    const res = await fetch(this.url);
    const data = await res.json();

    console.log(data.days[0]);
    /*LEFT SIDE*/

    //Title Section
    const cityName = this.searchInput.value.toUpperCase();
    this.city.textContent = cityName;

    //Date Time
    const date = data.days[0].datetime;
    const day = new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      weekday: "short",
    });

    const paraDay = this.todayDate;
    paraDay.textContent = day + ", " + date;
    paraDay.innerHTML = `<strong>${day}</strong>, ${date}`;

    //Temperature
    const temp = data.days[0].temp;
    const paraTemp = this.temperature;
    paraTemp.textContent = temp + "°C";

    //Weather Condition
    const condition = data.days[0].conditions;
    const paraCondition = this.weatherCondition;
    paraCondition.textContent = condition;

    //UV Index
    const uv = data.days[0].uvindex;
    const paraUv = this.uvIndex;
    paraUv.textContent = uv;

    //Cloudiness
    const cloud = data.days[0].cloudcover;
    const paraCloud = this.cloudiness;
    paraCloud.textContent = cloud + "%";

    //Humidity
    const hum = data.days[0].humidity;
    const paraHum = this.humidity;
    paraHum.textContent = hum + "%";

    //WIND SPEED
    const wind = data.days[0].windspeed;
    const paraWind = this.windSpeed;
    paraWind.textContent = wind + " km/h";

    //WEATEHR ICON
    const icon = data.days[0].icon;
    const weatherIcon = this.todayIcon;
    weatherIcon.src = `./weather-icons/${icon}.svg`;
  }

  async createRight() {
    const res = await fetch(this.url);
    const data = await res.json();

    const getNext24Hours = (data) => {
      const nowHour = new Date().getHours();
      const todayHours = data.days[0].hours.slice(nowHour);
      const tomorrowHours = data.days[1].hours.slice(0, nowHour);
      return [...todayHours, ...tomorrowHours];
    };

    const formatHour = (timeStr) => {
      const hour = parseInt(timeStr.slice(0, 2), 10);
      const suffix = hour >= 12 ? "PM" : "AM";
      return `${hour % 12 || 12} ${suffix}`;
    };

    const renderHourly = (hours) => {
      const container = this.hourly;
      container.textContent = "";

      hours.forEach((hour) => {
        const card = document.createElement("div");
        card.classList.add("hour-card");

        const time = document.createElement("p");
        time.textContent = formatHour(hour.datetime);

        const temp = document.createElement("p");
        temp.textContent = `${Math.round(hour.temp)}°`;

        const icon = document.createElement("img");
        icon.src = `./weather-icons/${hour.icon}.svg`;
        icon.alt = hour.conditions;

        card.append(time, icon, temp);
        container.append(card);
      });
    };

    renderHourly(getNext24Hours(data)); // this line actually runs it
  }

  async createFuture() {
    const res = await fetch(this.url);
    const data = await res.json();

    //DATE TIME (DAY AFTER TOMORROW)
    const dateAfterTmr = data.days[2].datetime;
    const dayAfterTmr = new Date(dateAfterTmr + "T00:00:00").toLocaleDateString(
      "en-US",
      {
        weekday: "short",
      },
    );
    const paraDayAfterTmr = document.querySelector(
      "#fd-after-tmr p:nth-child(2)",
    );
    paraDayAfterTmr.textContent = dayAfterTmr;
    paraDayAfterTmr.style.fontWeight = "bold";

    const paraDateAfterTmr = document.querySelector(
      "#fd-after-tmr p:nth-child(3)",
    );
    paraDateAfterTmr.textContent = dateAfterTmr;

    //TOMMOROW INFORMATION
    const tempMaxTmr = data.days[1].tempmax;
    document.querySelector("#max-temp-tmr").textContent =
      `Max: ${tempMaxTmr}°C`;
    const tempMinTmr = data.days[1].tempmin;
    document.querySelector("#min-temp-tmr").textContent =
      `Min: ${tempMinTmr}°C`;
    const rainChanceTmr = data.days[1].precipprob;
    document.querySelector("#rain-chance-tmr").textContent =
      `Chance: ${rainChanceTmr}%`;

    //DAY AFTER TOMORROW INFORMATION
    const tempMaxAfterTmr = data.days[2].tempmax;
    document.querySelector("#max-temp-after-tmr").textContent =
      `Max: ${tempMaxAfterTmr}°C`;
    const tempMinAfterTmr = data.days[2].tempmin;
    document.querySelector("#min-temp-after-tmr").textContent =
      `Min: ${tempMinAfterTmr}°C`;
    const rainChanceAfterTmr = data.days[2].precipprob;
    document.querySelector("#rain-chance-after-tmr").textContent =
      `Chance: ${rainChanceAfterTmr}%`;

    //ICONS FOR TOMORROW AND DAY AFTER TOMORROW
    const iconTmr = data.days[1].icon;
    const weatherIconTmr = document.querySelector("#weather-icon-tmr");
    weatherIconTmr.src = `./weather-icons/${iconTmr}.svg`;

    const iconAfterTmr = data.days[2].icon;
    const weatherIconAfterTmr = document.querySelector(
      "#weather-icon-after-tmr",
    );
    weatherIconAfterTmr.src = `./weather-icons/${iconAfterTmr}.svg`;
  }
}

const ui = new WeatherUI();
ui.bindEvents();

selectData();
selectHourlyData();
