const apiKey = "YOUR_API_KEY";

async function getWeather() {

    let city = document.getElementById("city").value;

    if(city.trim() === ""){
        alert("Please enter city name");
        return;
    }

    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        let response = await fetch(url);

        let data = await response.json();

        if(data.cod == "404"){
            alert("City not found");
            return;
        }

        // Display Data

        document.getElementById("cityName").innerText =
        data.name;

        document.getElementById("temp").innerText =
        `${Math.round(data.main.temp)}°C`;

        document.getElementById("condition").innerText =
        data.weather[0].main;

        document.getElementById("humidity").innerText =
        `${data.main.humidity}%`;

        document.getElementById("wind").innerText =
        `${data.wind.speed} km/h`;

        // Weather Icon

        let icon =
        data.weather[0].icon;

        document.querySelector(".weather-icon").src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;

    }

    catch(error){

        alert("Something went wrong");

        console.log(error);

    }
}
function toggleTheme(){

    document.body.classList.toggle("dark-mode");

    let btn = document.getElementById("themeBtn");

    if(document.body.classList.contains("dark-mode")){

        btn.innerText = "Light Mode";

        localStorage.setItem("theme","dark");

    }
    else{

        btn.innerText = "Dark Mode";

        localStorage.setItem("theme","light");

    }
}


/* Save Theme */

window.onload = function(){

    let savedTheme = localStorage.getItem("theme");

    if(savedTheme === "dark"){

        document.body.classList.add("dark-mode");

        document.getElementById("themeBtn").innerText =
        "Light Mode";
    }
}