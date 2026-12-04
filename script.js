const API_KEY = 'bdb837595fccd49c1d34a6c83247f35c';
const WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';
const AIR_URL = 'https://api.openweathermap.org/data/2.5/air_pollution';

const input = document.getElementById('city-input');
const btn = document.getElementById('search-btn');
const result = document.getElementById('result');
const error = document.getElementById('error-message');

async function getWeather(city) {
    // Скрываем старые данные перед новым поиском
    result.classList.add('hidden');
    error.classList.add('hidden');
    document.getElementById('aqi-block').classList.add('hidden');

    try {
        // Запрос погоды
        const res = await fetch(`${WEATHER_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=ru`);
        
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

        // Запрос качества воздуха (с защитой от ошибок)
        try {
            const lat = data.coord.lat;
            const lon = data.coord.lon;
            const airRes = await fetch(`${AIR_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}`);
            
            if (airRes.ok) {
                const airData = await airRes.json();
                const aqiValue = airData.list[0].main.aqi;
                
                const config = {
                    1: { text: 'Хорошее', color: '#22c55e' },
                    2: { text: 'Удовлетворительное', color: '#eab308' },
                    3: { text: 'Среднее', color: '#f97316' },
                    4: { text: 'Плохое', color: '#ef4444' },
                    5: { text: 'Очень плохое', color: '#991b1b' }
                };
                
                const info = config[aqiValue] || { text: 'Неизвестно', color: '#6b7280' };
                
                const aqiBlock = document.getElementById('aqi-block');
                const aqiStatus = document.getElementById('aqi-status');
                const aqiNum = document.getElementById('aqi-num');
                
                aqiStatus.textContent = info.text;
                aqiStatus.style.color = info.color;
                aqiNum.textContent = `(${aqiValue})`;
                aqiNum.style.color = info.color;
                
                aqiBlock.classList.remove('hidden');
            }
        } catch (airError) {
            console.log("Ошибка при загрузке воздуха:", airError);
        }

    } catch (e) {
        error.textContent = "Ошибка сети";
        error.classList.remove('hidden');
    }
}

btn.addEventListener('click', () => getWeather(input.value.trim()));
input.addEventListener('keypress', (e) => { if (e.key === 'Enter') btn.click(); });
window.onload = () => getWeather('Бишкек');
