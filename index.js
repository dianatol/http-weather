require('dotenv').config();

const http = require('http');
const config = require('./config');

const token = process.env.TOKEN || config.TOKEN;

const city = process.argv[2] || config.CITY;

if (!token) {
    console.log('Не указан API токен');
    process.exit(1);
}

const url =
    `http://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${token}&units=metric&lang=ru`;

http.get(url, (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        try {
            const weather = JSON.parse(data);

            if (weather.cod !== 200) {
                console.log('Ошибка:', weather.message);
                return;
            }

            console.log(`Город: ${weather.name}`);
            console.log(`Температура: ${weather.main.temp}°C`);
            console.log(`Ощущается как: ${weather.main.feels_like}°C`);
            console.log(`Погода: ${weather.weather[0].description}`);
        } catch (e) {
            console.log('Ошибка обработки ответа');
        }
    });
}).on('error', (err) => {
    console.log('Ошибка запроса:', err.message);
});