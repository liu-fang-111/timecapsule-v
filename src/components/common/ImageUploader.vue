<template>
  <div class="images-section" v-if="images.length > 0">
    <div class="images-grid">
      <div v-for="(image, index) in images" :key="index" class="image-grid-item">
        <div class="image-wrapper">
          <img :src="image.url" :alt="`图片${index + 1}`" class="grid-image">
          <button class="image-remove-btn" @click="$emit('remove-image', index)">×</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ImageUploader',
  props: {
    images: Array
  }
}
</script>

<style scoped>
.images-section {
  padding: 20px 20px 10px 20px;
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
}
.grid-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.image-remove-btn {
  position: absolute;
  top: 5px;
  right: 5px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(255, 107, 107, 0.9);
  color: white;
  border: none;
  cursor: pointer;
  font-size: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
  transition: all 0.2s;
}
.image-remove-btn:hover {
  background: #ff6b6b;
  transform: scale(1.1);
}
</style>