<template>
  <div v-if="show" class="image-modal" @click="$emit('close')">
    <div class="modal-content">
      <img :src="image.url" :alt="image.name">
    </div>
  </div>
</template>

<script>
export default {
  name: 'ImageModal',
  props: {
    show: Boolean,
    image: Object
  }
}
</script>

<style scoped>
.image-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  max-width: 95%;
  max-height: 95%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-content img {
  max-width: 100%;
  max-height: 95vh;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 10px;
}
</style>