const apiKey = "6fed0f7397b5a7374b29be244c35e3de";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

let search = document.querySelector(".search input");
let searchbtn = document.querySelector(".search button");
let weatherIcon = document.querySelector(".weather-icon");
let weather = document.querySelector(".weather");
let error = document.querySelector(".error");


async function checkWeather(cityName) {
    const response = await fetch(apiUrl + cityName + `&appid=${apiKey}`);
    
if(response.status == 404){
    error.style.display="block";
    weather.style.display= "none";
}
else{
    var data = await response.json();
    
    console.log(data);

    let city=document.querySelector(".city");
    let temp = document.querySelector(".temp");
    let humidity = document.querySelector(".humidity");
    let wind = document.querySelector(".wind");

    city.innerText=data.name;
    temp.innerText=Math.floor(data.main.temp)+ "°C";
    humidity.innerText=data.main.humidity + "%";
    wind.innerText=data.wind.speed + "km/h"

    if(data.weather[0].main=="Clouds") {
        weatherIcon.src = "images/clouds.png";
    }
    else if(data.weather[0].main=="Clear") {
        weatherIcon.src = "images/clear.png";
    }
    else if(data.weather[0].main=="Rain") {
        weatherIcon.src = "images/rain.png";
    }
    else if(data.weather[0].main=="Drizzle") {
        weatherIcon.src = "images/drizzle.png";
    }
    else if(data.weather[0].main=="Mist") {
        weatherIcon.src = "images/mist.png";
    }
    
    weather.style.display = "block";
    error.style.display = "none";
    
}
}

    
searchbtn.addEventListener("click",() => {
    checkWeather(search.value);
})




