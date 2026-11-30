const API_KEY = 'bdb837595fccd49c1d34a6c83247f35c';
const URL = 'https://api.openweathermap.org/data/2.5/weather';

const input = document.getElementById('city-input');
const btn = document.getElementById('search-btn');
const result = document.getElementById('result');
const error = document.getElementById('error-message');

// Функция запроса
async function getWeather(city) {
    result.classList.add('hidden');
    error.classList.add('hidden');

    try {
        const res = await fetch(`${URL}?q=${city}&appid=${API_KEY}&units=metric&lang=ru`);
        
        if (!res.ok) {
            error.textContent = res.status === 401 ? "Ключ неактивен" : "Город не найден";
            error.classList.remove('hidden');
            return;
        }

        const data = await res.json();
        
        document.getElementById('city-name').textContent = data.name;
        document.getElementById('temp').textContent = Math.round(data.main.temp);
        document.getElementById('description').textContent = data.weather[0].description;
        document.getElementById('weather-icon').src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        
        result.classList.remove('hidden');
    } catch (e) {
        error.textContent = "Ошибка сети";
        error.classList.remove('hidden');
    }
}

// Клик по кнопке
btn.addEventListener('click', () => getWeather(input.value.trim()));

// Enter в поле
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') btn.click();
});

// Загрузка при старте
window.onload = () => getWeather('Бишкек');