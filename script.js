let input = document.querySelector("#cityInput");
let button = document.querySelector("#getWeather");
let result = document.querySelector("#result");
let error = document.querySelector("#error");

button.addEventListener("click", async function () {

    let city = input.value;

    if (city === "") {
        error.textContent = "Please enter a city";
        result.textContent = "";
        return;
    }

    try {
        error.textContent = "";
        result.textContent = "Loading...";

        let response = await fetch(`https://wttr.in/${city}?format=3`);
        let data = await response.text();

        result.textContent = data;

    } catch {
        error.textContent = "Failed to fetch weather";
        result.textContent = "";
    }

});