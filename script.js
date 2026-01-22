const dogApi = document.getElementById('dog-api');
const locationInput = document.getElementById('locationInput');
const cityName = locationInput.value.trim();
const searchButton = document.getElementById('searchButton')
const resultsContainer = document.getElementById('weatherResults');

//Dog Image

async function getDogImage() {
    const response = await fetch ();
    const data = await response.json();
    const dogApi = document.getElementById('dog-output');
    if (dogApi) dogApi.innerHTML= "";
    const img = document.createElement('img');
    img.src = data.message;
    dogApi.appendChild(img);
    console.log('Dog Image URL:', data.message);
}

//Weather API

async function getWeatherInfo() {

    //weatherResults.innerHTML = 'Loading...';

    if (cityName.length < 3) {
        weatherResults.innerHTML = 'Please enter at least 3 characters of a city name.';
        return;
    }

    try {
        const geoUrl = `https://geocoding-api.open-meteo.com{cityName}&count=1&language=en&format=json`;
        const geoResponse = await fetch(geoUrl);
    

        if (!geoResponse.ok) {
            throw new Error('Geocoding API request failed');
            }
        
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            weatherResults.innerHTML = 'City not found.';
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        const weatherUrl = `https:////api.open-meteo.com{latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error('Weather API request failed.');
        }
        const weatherData = await weatherResponse.json();

        displayWeather(weatherData, name, country);
    } catch (error) {
        console.error('Error fetching weather data:', error);
        weatherResult.innerHTML = 'An error occurred while fetching weater data.';
    }
}
    function displayWeather(data, cityName, countryName) {
        const weatherResult = document.getElementById('weatherResult');
        //clear loading message
        //weatherRusult.innerHTML = '';
        const { current_weather, daily } = data;

        const cityHeader = document.createElement('h2');
        cityHeader.textContent = `Current Weather in ${cityName}, ${countryName}`;
        weatherResult.appendChild(cityHeader);

        const tempPara = document.createElement('p');
        tempPara.textContent = `Temperature: ${current_weather.temperature} C`;
        weatherResult.appendChild(tempPara);

        const windSpeed = document.createElement('p');
        windSpeed.textContent = `Wind Speed: ${current_weather.windspeed} km/h`;
        weatherResult.appendChild(windSpeed);

        const todayHigh = daily.temperature_2m_max[0];
        const todayLow = daily.temperature_2m_min[0];
        const dailyTemp = document.createElement('p');
        dailyTemp.textContent= `Today's High: ${todayHigh} C, Low: ${todayLow} C`;
        weatherResult.appendChild(dailyTemp);
    }