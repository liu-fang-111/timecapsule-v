<template>
  <div class="weather-section">
    <div class="weather-icon" @click="$emit('update:showWeatherPanel', !showWeatherPanel)">
      <img :src="getWeatherIcon(selectedWeather)" :alt="selectedWeather" width="40" height="40">
    </div>
    <div v-if="showWeatherPanel" class="weather-panel">
      <div class="weather-grid">
        <div v-for="weather in weatherIcons" :key="weather" class="weather-option" @click="$emit('select-weather', weather)">
          <img :src="getWeatherIcon(weather)" :alt="weather" width="24" height="24">
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'WeatherPicker',
  props: {
    selectedWeather: Number,
    showWeatherPanel: Boolean,
    weatherIcons: Array,
    getWeatherIcon: Function
  }
}
</script>

<style scoped>
.weather-section {
  position: relative;
  flex: 1;
  display: flex;
  justify-content: flex-end;
}
.weather-icon {
  cursor: pointer;
  padding: 5px;
  border-radius: 30%;
  transition: background-color 0.2s;
  background: rgba(255, 255, 255, 0.2);
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.weather-icon:hover {
  background: rgba(255, 255, 255, 0.3);
}
.weather-icon img {
  width: 40px;
  height: 40px;
}
.weather-panel {
  position: absolute;
  top: 60px;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 10px;
  padding: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  z-index: 100;
  width: 300px;
}
.weather-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
}
.weather-option {
  padding: 5px;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.2s;
  display: flex;
  justify-content: center;
  align-items: center;
}
.weather-option:hover {
  background-color: rgba(120, 168, 252, 0.3);
}
</style>