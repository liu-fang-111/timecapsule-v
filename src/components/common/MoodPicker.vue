<template>
  <div class="mood-section">
    <div class="mood-icon" @click="$emit('update:showMoodPanel', !showMoodPanel)">
      <img :src="getMoodIcon(selectedMood)" :alt="selectedMood" width="40" height="40">
    </div>
    <div v-if="showMoodPanel" class="mood-panel">
      <div class="mood-grid">
        <div v-for="mood in moodIcons.filter(m => m !== 21)" :key="mood" class="mood-option" @click="$emit('select-mood', mood)">
          <img :src="getMoodIcon(mood)" :alt="mood" width="30" height="30">
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MoodPicker',
  props: {
    selectedMood: Number,
    showMoodPanel: Boolean,
    moodIcons: Array,
    getMoodIcon: Function
  }
}
</script>

<style scoped>
.mood-section {
  position: relative;
  flex: 0 0 auto;
  display: flex;
  justify-content: center;
}
.mood-icon {
  cursor: pointer;
  padding: 5px;
  border-radius: 50%;
  transition: background-color 0.2s;
  background: rgba(255, 255, 255, 0.2);
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.mood-icon:hover {
  background: rgba(255, 255, 255, 0.3);
}
.mood-icon img {
  width: 60px;
  height: 60px;
}
.mood-panel {
  position: absolute;
  top: 60px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  width: 400px;
  max-width: 90vw;
  max-height: 300px;
  overflow-y: auto;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}
.mood-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 8px;
}
.mood-option {
  padding: 5px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(255, 255, 255, 0.5);
}
.mood-option:hover {
  background: rgba(120, 168, 252, 0.3);
  transform: scale(1.1);
}
.mood-option img {
  width: 30px;
  height: 30px;
}
</style>