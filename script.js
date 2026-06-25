 const apikey="c4386e7013c74bcd3185d9cb8ef2c484";
const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const weaterIcon=document.querySelector("weather-icon")
const searchbox=document.querySelector(".search input");
const searchbtn=document.querySelector(".search button");
async function checkWeather(city){
    const response=await fetch(apiurl+city+`&appid=${apikey}`);
    const data=await response.json();
    console.log(data);
    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°C";
    document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
    document.querySelector(".wind").innerHTML=data.wind.speed+ "km/h";

    if(data.weather[0].main=="Clouds"){
        weatherIcon.src="Images/clouds.png"
    }
     if(data.weather[0].main=="Clear"){
        weatherIcon.src="Images/clouds.png"
    }
     if(data.weather[0].main=="Rain"){
        weatherIcon.src="Images/clouds.png"
    }
     if(data.weather[0].main=="Drizzle"){
        weatherIcon.src="Images/clouds.png"
    }

    






}

searchbtn.addEventListener("click",()=>{
    checkWeather(searchbox.value)
})


