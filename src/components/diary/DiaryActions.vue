<template>
  <div class="diary-actions">
    <button class="action-btn" @click="$emit('edit')" title="编辑">
      <img :src="editIcon" alt="编辑" width="20" height="20">
    </button>
    <button class="action-btn" @click="$emit('delete')" title="删除">
      <img :src="deleteIcon" alt="删除" width="20" height="20">
    </button>
  </div>
</template>

<script>
export default {
  name: 'DiaryActions',
  props: {
    editIcon: String,
    deleteIcon: String
  }
}
</script>

<style scoped>
.diary-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 15px;
  margin-top: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.action-btn {
  background: rgba(120, 168, 252, 0.1);
  border: 1px solid rgba(120, 168, 252, 0.3);
  border-radius: 8px;
  padding: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn:hover {
  background: rgba(120, 168, 252, 0.3);
  transform: translateY(-2px);
}

.action-btn:active {
  transform: translateY(0);
}
</style>