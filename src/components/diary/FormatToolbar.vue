<template>
  <div class="toolbar">
    <div class="tool-group left-group">
      <button class="tool-btn" :class="{ 'active': isBold }" @mousedown.prevent="$emit('apply-format', 'bold')" title="加粗">
        <span style="color: gray;">B</span>
      </button>
      <input type="color" class="color-picker" :value="currentColor" @input="$emit('update:currentColor', $event.target.value)" @change="$emit('apply-color')" title="文字颜色">
    </div>

    <div class="tool-group center-group">
      <button class="save-btn-toolbar" @click="$emit('save')" title="保存日记">
        {{ isEditMode ? '保存修改' : '保存日记' }}
      </button>
    </div>

    <div class="tool-group right-group">
      <button class="tool-btn" @click="$emit('insert-time')" title="插入当前时间">
        <img src="../../assets/tools-icons/time.png" alt="" style="width: 30px; height: 30px; vertical-align: middle;">
      </button>
      <button class="tool-btn" @click="$emit('upload-image')" title="上传图片">
        <img src="../../assets/tools-icons/picture.png" alt="" style="width: 30px; height: 30px; vertical-align: middle;">
      </button>
      <button class="tool-btn" @click="$emit('show-location')" title="输入地址">
        <img src="../../assets/tools-icons/location.png" alt="" style="width: 30px; height: 30px; vertical-align: middle;">
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FormatToolbar',
  props: {
    isBold: Boolean,
    currentColor: String,
    isEditMode: Boolean
  }
}
</script>

<style scoped>
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.1);
  position: relative;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}
.left-group {
  justify-content: flex-start;
}
.center-group {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}
.right-group {
  justify-content: flex-end;
}
.tool-group {
  display: flex;
  gap: 10px;
}
.tool-btn {
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid white;
  color: white;
  padding: 8px 12px;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 1rem;
}
.tool-btn:hover {
  background: rgba(120, 168, 252, 0.3);
  border-color: #78a8fc;
}
.tool-btn.active {
  background: #78a8fc;
  border-color: #78a8fc;
}
.save-btn-toolbar {
  background: #78a8fc;
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 8px 24px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 1.2rem;
  min-width: 200px;
  font-weight: 500;
}
.save-btn-toolbar:hover {
  box-shadow: 0 3px 6px rgba(83, 83, 83, 0.8);
  transform: translateY(-2px);
}
.save-btn-toolbar:active {
  transform: translateY(1px);
}
.color-picker {
  width: 50px;
  height: 50px;
  border: none;
  background: none;
  cursor: pointer;
  padding: 0;
}
</style>