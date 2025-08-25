export const fetchWeather = async (lat, lon, place) => {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,rain,is_day&daily=rain_sum,apparent_temperature_max,apparent_temperature_min,daylight_duration&timezone=Africa%2FLagos`;
    const response = await fetch(url);
    const json = await response.json();
    return json;
  } catch (e) {
    console.warn(e);
    alert("Error fetching weather data.");
    return null;
  }
};