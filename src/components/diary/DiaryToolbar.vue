<template>
  <div class="editor-toolbar">
    <div class="date-info">
      <span class="current-date">{{ formatDate(date) }}</span>
    </div>
    
    <div class="mood-section">
      <div class="mood-icon">
        <img :src="getMoodIcon(mood)" :alt="mood" width="40" height="40">
      </div>
    </div>

    <div class="weather-section">
      <div class="weather-icon">
        <img :src="getWeatherIcon(weather)" :alt="weather" width="40" height="40">
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DiaryToolbar',
  props: {
    date: String,
    mood: Number,
    weather: Number,
    getMoodIcon: Function,
    getWeatherIcon: Function
  },
  methods: {
    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleDateString('zh-CN', { 
        year: 'numeric', month: 'long', day: 'numeric' 
      });
    }
  }
}
</script>

<style scoped>
.editor-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 5px 15px 5px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 15px;
}

.date-info {
  font-size: 1.2rem;
  color: white;
  font-weight: 500;
  text-align: left;
  flex: 1;
}

.mood-section {
  flex: 0 0 auto;
  display: flex;
  justify-content: center;
}

.mood-icon {
  padding: 5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mood-icon img {
  width: 40px;
  height: 40px;
}

.weather-section {
  flex: 1;
  display: flex;
  justify-content: flex-end;
}

.weather-icon {
  padding: 5px;
  border-radius: 30%;
  background: rgba(255, 255, 255, 0.2);
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.weather-icon img {
  width: 40px;
  height: 40px;
}

@media (max-width: 768px) {
  .editor-toolbar {
    flex-wrap: wrap;
    gap: 10px;
  }
}
</style>