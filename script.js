 const apikey="c4386e7013c74bcd3185d9cb8ef2c484";
const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const weatherIcon=document.querySelector(".weather-icon")
const searchbox=document.querySelector(".search input");
const searchbtn=document.querySelector(".search button");

let currentTempC=0;
let currentFeelsC=0;
let isCelsius=true;


async function checkWeather(city){
    const response=await fetch(apiurl+city+`&appid=${apikey}`);
    if(response.status==404){
        document.querySelector(".error").style.display="block";
        document.querySelector(".weather").style.display="none";
        
    }
    else{
     const data=await response.json();

    currentTempC=Math.round(data.main.temp);
    currentFeelsC=Math.round(data.main.feels_like);
    isCelsius=true;
    document.getElementById("unit-toggle").innerText="Switch to °F";


    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=currentTempC+"°C";
    document.querySelector(".feels-like").innerHTML="Feels like:"+currentFeelsC+"°C";
    document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
    document.querySelector(".wind").innerHTML=data.wind.speed+"km/h";
    

    if(data.weather[0].main=="Clouds"){
        weatherIcon.src="Images/clouds.png";
    }
    else if(data.weather[0].main=="Clear"){
        weatherIcon.src="Images/clear.png";
    }
     else if(data.weather[0].main=="Rain"){
        weatherIcon.src="Images/Rain.png";
    }
     else if(data.weather[0].main=="Drizzle"){
        weatherIcon.src="Images/drizzle.png";
    }

    const card=document.querySelector(".card");
    if (data.weather[0].main=="Rain" || data.weather[0].main=="Drizzle")
       {
        card.style.background="linear-gradient(135deg,#00b4db,#0083b0)";
       }
    else if (data.weather[0].main=="Clear")
    {
        card.style.background="linear-gradient(135deg,#f7971e,#ffd200)";
    }
    else if (data.weather[0].main=="Clouds")
    {
        card.style.background="linear-gradient(135deg,#bdc3c7,#2c3e50)";
    }
    else {
        card.style.background="linear-gradient(135deg,#00feba,#5b548a)";
    }

    document.querySelector(".weather").style.display="block";
      document.querySelector(".error").style.display="none";
    }
}


document.getElementById("unit-toggle").addEventListener("click",() =>{
    isCelsius=!isCelsius;
    if(isCelsius){
        document.querySelector(".temp").innerHTML=currentTempC+"°C";
         document.querySelector(".feels-like").innerHTML="Feels like :"+currentFeelsC+"°C";
          document.querySelector("unit-toggle").innerText="Switch to °F";
    }else{
        let tempF=Math.round((currentTempC*9/5)+32);
        let feelsF=Math.round((currentFeelsC*9/5)+32);
        document.querySelector(".temp").innerHTML=tempF+"°F";
        document.querySelector(".feels-like").innerHTML="Feels like: "+feelsF+"°F";
        document.querySelector(".unit-toggle").innerText="Switch to °C";
    }

});

searchbtn.addEventListener("click",()=>{
    checkWeather(searchbox.value)
});

searchbox.addEventListener("keypress",(e)=>{
    if (e.key=="Enter") checkWeather(searchbox.value);
});


