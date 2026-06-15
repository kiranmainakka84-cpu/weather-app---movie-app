async function getWeather() {

    let city = document.getElementById("city").value;

    let apiKey = c5c0b7bf614d214319e32e23fc9a521c
;

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        let response = await fetch(url);
        let data = await response.json();

        document.getElementById("result").innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Weather: ${data.weather[0].description}</p>
        `;

    } catch(error) {

        document.getElementById("result").innerHTML =
        "Error fetching weather data";

    }
}