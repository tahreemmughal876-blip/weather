function getWeather() {

    const cityNameRef = document.querySelector("#cityName");
    const cityNameValue = cityNameRef.value;
    const divRef = document.querySelector("#weather");

    if (cityNameValue === "") {
        alert("Please Enter City Name");
        return;
    }

    fetch(`https://p2pclouds.up.railway.app/v1/learn/weather?city=${cityNameValue}`)

    .then((response) => {
        return response.json();
    })

    .then((data) => {

        divRef.innerHTML = `
        <div>
            <h2>City: ${data.location.name}</h2>

            <h3>Country: ${data.location.country}</h3>

            <h1>Temperature: ${data.current.temp_c} °C</h1>

            <h2>Feels Like: ${data.current.feelslike_c} °C</h2>

            <h3>Humidity: ${data.current.humidity}%</h3>

            <h3>Condition: ${data.current.condition.text}</h3>

            <h3>Wind Speed: ${data.current.wind_kph} km/h</h3>
        </div>
        `;
    })

    .catch((err) => {
        console.log(err);

        divRef.innerHTML = `
        <h2>City Not Found!</h2>
        `;
    });

}