<template>
  <div class="signature-area" v-if="timeInfo || locationInfo">
    <div v-if="timeInfo" class="signature-item">
      <img :src="timeIcon" alt="时间" class="signature-icon">
      <span>{{ timeInfo }}</span>
    </div>
    <div v-if="locationInfo" class="signature-item">
      <img :src="locationIcon" alt="位置" class="signature-icon">
      <span>{{ locationInfo }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DiarySignature',
  props: {
    timeInfo: String,
    locationInfo: String,
    timeIcon: String,
    locationIcon: String
  }
}
</script>

<style scoped>
.signature-area {
  padding: 10px 0 0 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
  width: 100%;
  background: transparent;
  pointer-events: none;
  user-select: none;
  border-top: 1px dashed rgba(255, 255, 255, 0.2);
  margin-top: 10px;
}

.signature-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-style: italic;
  transform: skew(-10deg);
  color: rgb(102, 102, 102);
  font-size: 1.1em;
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.4);
  border-radius: 20px;
  backdrop-filter: blur(5px);
  width: fit-content;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.signature-icon {
  width: 20px;
  height: 20px;
  vertical-align: middle;
  flex-shrink: 0;
  opacity: 0.7;
}

@media (max-width: 768px) {
  .signature-item {
    white-space: normal;
    word-break: break-all;
  }
}
</style>