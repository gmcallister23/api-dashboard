const dogApi = document.getElementById('dog-api');
const locationInput = document.getElementById('cityInput');
//const cityName = locationInput.value.trim();
const searchButton = document.getElementById('searchButton')
const resultsContainer = document.getElementById('weatherResults');

//Dog Image

async function getDogImage() {
    const response = await fetch ('https://dog.ceo/api/breeds/image/random ');
    const data = await response.json();
    const dogApi = document.getElementById('dog-output');
    if (dogApi) dogApi.innerHTML= "";
    const img = document.createElement('img');
    img.src = data.message;
    dogApi.appendChild(img);
    console.log('Dog Image URL:', data.message);
}

async function getCatImage() {
    const response = await fetch ('https://api.thecatapi.com/v1/images/search');
    const data = await response.json();
    const catApi = document.getElementById('cat-output');
    if (catApi) catApi.innerHTML = "";
    const img = document.createElement('img');
    img.src = data[0].url;
    catApi.appendChild(img);
    console.log('Cat Imgae URL: ', data[0].url);
}

//Weather API

async function getWeatherInfo() {

    const cityName = locationInput.value.trim();

    weatherResults.innerHTML = 'Loading...';
    //weatherResults.innerHTML = '';

    if (cityName.length < 3) {
        weatherResults.innerHTML = 'Please enter at least 3 characters of a city name.';
        return;
   }

    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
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

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error('Weather API request failed.');
        }
        const weatherData = await weatherResponse.json();

        displayWeather(weatherData, name, country);
    } catch (error) {
        console.error('Error fetching weather data:', error);
        weatherResults.innerHTML = 'An error occurred while fetching weather data.';
    }
}
    function displayWeather(data, cityName, countryName) {
        const weatherResults = document.getElementById('weatherResults');
        //clear loading message
        weatherResults.innerHTML = '';
        const { current_weather, daily } = data;

        const cityHeader = document.createElement('h2');
        cityHeader.textContent = `Current Weather in ${cityName}, ${countryName}`;
        weatherResults.appendChild(cityHeader);

        const tempPara = document.createElement('p');
        tempPara.textContent = `Temperature: ${current_weather.temperature} C`;
        weatherResults.appendChild(tempPara);

        const windSpeed = document.createElement('p');
        windSpeed.textContent = `Wind Speed: ${current_weather.windspeed} km/h`;
        weatherResults.appendChild(windSpeed);

        const todayHigh = daily.temperature_2m_max[0];
        const todayLow = daily.temperature_2m_min[0];
        const dailyTemp = document.createElement('p');
        dailyTemp.textContent= `Today's High: ${todayHigh} C, Low: ${todayLow} C`;
        weatherResults.appendChild(dailyTemp);
    }
// function displayWeatherResult(city, country, temp) {
//             const resultsContainer = document.getElementById('weatherResults');
//             const weatherCard = document.createElement('div');
//             weatherCard.classList.add('weather-card');
//             weatherCard.innerHTML = `
//                 <div class="city-name">${city}, ${country}</div>
//                 <div>Current Temperature: ${temp}°F</div>
//             `;
//             resultsContainer.appendChild(weatherCard);
//         }
    //getDogImage();
    //getWeatherInfo();


async function getExchangeRate() {
    const api = "https://api.frankfurter.app/latest";

    const amount = document.getElementById('amount').value;
    const from = document.getElementById('fromCurrency').value;
    const to = document.getElementById('toCurrency').value;
    const results = document.getElementById('currency-output');

    try {
        const response = await fetch (`${api}?amount=${amount}&from=${from}&to=${to}`);
        const data = await response.json();
        const rate = data.rates[to];
        const converted = amount * rate;
        results.innerText = `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
    } catch (error) {
        console.error('Error:', error);
        results.innerText = 'Error fetching data'
    }
        
}

async function getTrendingMovies(){
    const trendingMovies = document.getElementById('movies-output');

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMjc1ZDc5N2RmODM4NGJkMjRlNTFhOTdkNmQ3ZWEzZiIsIm5iZiI6MTc2NTU0Nzc4MC4wODgsInN1YiI6IjY5M2MxZjA0NGYzN2E2NzYwYTBjMTg3NiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.4fBOBPEkuvX5uKBj3CipKp45hhEptMUi1t-BW3ZMLFE'
  }
};


    try {
        const response = await fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', options)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const trendingMovies = data.results.slice(0, 5);
        console.log("Trending movies data:", trendingMovies);

        displayMovies(trendingMovies);

    } catch (error) {
        console.error('Error:', error);
        trendingMovies.innerText = 'Error fetching data.'
    }
        function displayMovies(movies) {
             const trendingMovies = document.getElementById('movies-output')
            if (!trendingMovies) {
                console.error("HTML element with id 'movies-output' not found!");
                return;
                }
            let html = '';   
            movies.forEach(movie => {   
             html += 
            `<h2>${movie.title}<h2><p>ReleaseDate: ${movie.release_date}</p>`
            })
            trendingMovies.innerHTML = html;
        }
}

async function getRandomGitHubUser() {
    const userDetails = document.getElementById('github-user-output');
    const maxPages = 100;
    const randomPage = Math.floor(Math.random() * maxPages) + 1;

    const apiUrl = new URL(`https://api.github.com/search/users`);

    apiUrl.searchParams.append('q', 'repos > 0');
    apiUrl.searchParams.append('per_page', '1');
    apiUrl.searchParams.append('page', randomPage);

    

    try {
        //const response = await fetch(apiUrl);

        let response = await fetch(apiUrl, {
        headers: {
            'Accept': 'application/vnd.github+json'
            }
        })

        if (!response.ok) {
            console.error(`GitHub API error: ${response.status} - ${response.status}`);
            return null;
        }
        const data = await response.json();

        if (data.items && data.items.length > 0) {
            const user = data.items[0];

            const userResponse = await fetch(`https://api.github.com/users/${user.login}`);
            const fullUser = userResponse.ok ? await userResponse.json() : user;
            displayUser(fullUser);

        } else {
            console.log('No user found, try again ');
            userDetails.innerHTML = "<p>No user found, try again</p>";
            return null
        }
    } catch (error) {
        console.error('Error fetching GitHub user:', error);
        return null;
    }
    function displayUser(user) {
        const userDetails = document.getElementById('github-user-output');
        userDetails.innerHTML = `
        <h2>${user.login}</h2>
        <p><strong>User Name</strong>${user.login}<p>
        <p><strong>Repos</strong>${user.public_repos}<p>
        <p><strong>Followers</strong>${user.followers}<p>
        <p><strong>Following</strong>${user.following}<p>
        <img src="${user.avatar_url}">
        `

    }
} 

async function getStockInfo() {
    const stockApiKey = 'YlejLXdF8AjXDQ13Tz2EYwk1yanjoUeK';
    const url = `https://financialmodelingprep.com/stable/biggest-gainers?apikey=${stockApiKey}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! staute: ${response.status}`);
        }
        const data = await response.json();

        const topStocks = data.slice(0, 5);

        console.log('Top 5 stocks: ', topStocks);

        topStocks.forEach((stock, index) => {
            console.log(`${index + 1}.${stock.symbol} - ${stock.price}`);
        });

        const stockList = document.createElement('ul');
        topStocks.forEach(stock => {
            const stockItem = document.createElement('li');
            stockItem.textContent = `${stock.symbol} - ${stock.price}`;
            stockList.appendChild(stockItem);
        });
        const stockApi = document.getElementById("stock-output");
        if (stockApi) stockApi.innerHTML = "";
        stockApi.appendChild(stockList);

        return topStocks;
    } catch (error) {
        console.error("Error fetching stock information, error");
    }

}

async function getRandomJoke() {
    const response = await fetch("https://v2.jokeapi.dev/joke/Any?safe-mode");
    const data = await response.json();
    const jokeApi = document.getElementById("joke-output");

    if (jokeApi) {
   jokeApi.innerHTML = "";
    if (data.type === "single") {
        jokeApi.innerHTML = `<p>${data.joke}</p>`;
    } else if (data.type === "twopart") {
        jokeApi.innerHTML = `<p>${data.setup}</p><p>${data.delivery}</p>`;
    }
    console.log('Random joke: ', data.joke);
 } 
}
