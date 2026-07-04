
const searchInput = document.querySelector('.search-bar');
const searchButton = document.querySelector('.search-icon');
const cityName = document.querySelector('.places');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.querySelector('.valueH');
const windSpeed = document.querySelector('.valueWS');
const pressure = document.querySelector('.valueP');

const API_KEY = 'ccb815f65fbcf46a7d616f055acc183e'; 


async function checkWeather(city) {
    
    if (!city || !city.trim()) {
        city = 'San Francisco';
        searchInput.value = 'San Francisco'; 
    }

    try {
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=imperial`;
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
            throw new Error('City not found');
        }

        const data = await response.json();
        
        
        cityName.textContent = `${data.name}, ${data.sys.country}`;
        temperature.textContent = `${getWeatherIcon(data.weather[0].main)} ${Math.round(data.main.temp)}°F`;
        description.textContent = data.weather[0].description;
        humidity.textContent = `${data.main.humidity}%`;
        windSpeed.textContent = `${Math.round(data.wind.speed)} mph`;
        pressure.textContent = `${data.main.pressure} hPa`;

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}


function getWeatherIcon(condition) {
    switch (condition.toLowerCase()) {
        case 'clouds': return '☁️';
        case 'clear': return '☀️';
        case 'rain': return '🌧️';
        case 'snow': return '❄️';
        case 'thunderstorm': return '⛈️';
        default: return '⛅';
    }
}


searchButton.addEventListener('click', () => {
    checkWeather(searchInput.value);
});

searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        checkWeather(searchInput.value);
    }
});


checkWeather('San Francisco');

