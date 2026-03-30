<template>
  <Teleport to="body">
    <div v-if="show" class="location-modal">
      <div class="modal-content">
        <h3>输入位置信息</h3>
        <input 
          type="text" 
          :value="modelValue"
          @input="$emit('update:modelValue', $event.target.value)"
          placeholder="请输入您的位置（例如：贵州省贵阳市南明区花果园街道）"
          class="location-input"
          @keyup.enter="$emit('confirm')"
        >
        <div class="modal-buttons">
          <button class="confirm-btn" @click="$emit('confirm')">确认</button>
          <button class="cancel-btn" @click="$emit('close')">取消</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script>
export default {
  name: 'LocationModal',
  props: {
    show: Boolean,
    modelValue: String
  },
   emits: ['update:modelValue', 'confirm', 'close'] 
}
</script>

<style scoped>
.location-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.modal-content {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  width: 90%;
  max-width: 500px;
}
.modal-content h3 {
  margin: 0 0 20px 0;
  color: #333;
  font-size: 1.2rem;
  font-weight: 600;
}
.location-input {
  width: 100%;
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  margin-bottom: 20px;
  transition: border-color 0.2s;
}
.location-input:focus {
  outline: none;
  border-color: #78a8fc;
}
.modal-buttons {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}
.confirm-btn, .cancel-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}
.confirm-btn {
  background: #78a8fc;
  color: white;
}
.confirm-btn:hover {
  background: #5d96f9;
  transform: translateY(-1px);
}
.cancel-btn {
  background: #f0f0f0;
  color: #666;
}
.cancel-btn:hover {
  background: #e0e0e0;
}
</style>