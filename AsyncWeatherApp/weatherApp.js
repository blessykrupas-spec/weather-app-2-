const fs = require('fs').promises;
const { EventEmitter } = require('events');

const emitter = new EventEmitter();


emitter.on('fetched', async (weatherData) => {
  
  displayWeather(weatherData);
});


function displayWeather(data) {
  const loc = `${data.location.city}, ${data.location.country}`;
  const cur = data.current;
  console.log('='.repeat(50));
  console.log(`Weather for: ${loc}`);
  console.log('='.repeat(50));
  console.log(`Current: ${cur.temperature_c.toFixed(1)}°C — ${cur.condition}`);
  console.log(`Humidity: ${cur.humidity}%  |  Wind: ${cur.wind_kmph} km/h`);
  console.log('-'.repeat(50));
  console.log('3-day forecast:');
  data.forecast.forEach(f => {
    console.log(`${f.day.padEnd(3)} | ${f.min_c}°C - ${f.max_c}°C  |  ${f.condition}`);
  });
  console.log('='.repeat(50));
}


async function fetchWeatherFromFile(path = 'weather.json', delayMs = 1500) {
  try {
    const raw = await fs.readFile(path, 'utf8');
   
    setTimeout(() => {
      try {
        const parsed = JSON.parse(raw);
        
        emitter.emit('fetched', parsed);
      } catch (parseErr) {
        console.error('Failed to parse JSON:', parseErr.message);
      }
    }, delayMs);
  } catch (err) {
    console.error('Error reading file:', err.message);
  }
}


(async function main() {
  console.log('Requesting weather... (simulated network)');
  await fetchWeatherFromFile('weather.json', 1500);
})();
