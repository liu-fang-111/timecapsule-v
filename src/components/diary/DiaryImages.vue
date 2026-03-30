<template>
  <div class="images-section" v-if="images && images.length > 0">
    <div class="images-grid">
      <div v-for="(image, index) in images" :key="index" class="image-grid-item">
        <div class="image-wrapper" @click="$emit('view-image', image)">
          <img :src="image.url" :alt="`图片${index + 1}`" class="grid-image">
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DiaryImages',
  props: {
    images: Array
  }
}
</script>

<style scoped>
.images-section {
  padding: 0 0 15px 0;
  background: transparent;
}

.images-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
}

.image-grid-item {
  aspect-ratio: 1;
  width: 100%;
}

.image-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 8px;
  overflow: hidden;
  border: 2px solid rgba(255, 255, 255, 0.3);
  background: rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.2s;
}

.image-wrapper:hover {
  transform: scale(1.02);
}

.grid-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 768px) {
  .images-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>