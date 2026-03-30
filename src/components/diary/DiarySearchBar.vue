<template>
  <div class="search-container">
    <div class="search-box">
      <input 
        type="text" 
        :value="searchText"
        @input="$emit('update:searchText', $event.target.value)"
        placeholder="搜索日记内容..."
        class="search-input"
      >
      <img :src="searchIcon" alt="搜索" class="search-icon">
    </div>
  </div>
</template>

<script>
export default {
  name: 'DiarySearchBar',
  props: {
    searchText: String,
    searchIcon: String
  }
}
</script>

<style scoped>
.search-container {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 1000;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  width: 250px;
  padding: 10px 40px 10px 15px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 25px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 14px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.2);
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.search-icon {
  position: absolute;
  right: 15px;
  width: 20px;
  height: 20px;
  cursor: pointer;
}

@media (max-width: 768px) {
  .search-input {
    width: 250px;
  }
  .search-input:focus {
    width: 280px;
  }
}
</style>