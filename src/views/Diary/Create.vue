<template>
  <div class="time-capsule">
    <header class="header">
      <p class="title">时光胶囊</p>
      <p class="tagline">记录不只是文字，更是当时的感受</p>
    </header>

    <main class="main">
      <aside class="sidebar" :class="{ 'collapsed': isCollapsed }">
        <div class="sidebar-header">
          <h3 v-if="!isCollapsed">{{ isLoggedIn ? '欢迎您！' : '您好！' }}</h3>
          <button class="toggle-btn" @click="toggleSidebar">
            {{ isCollapsed ? '→' : '←' }}
          </button>
        </div>

        <div class="sidebar-content" v-if="!isCollapsed">
          <template v-if="!isLoggedIn">
            <router-link to="/login" class="sidebar-item" :class="{'active':$route.path ==='/login'}">登录账号</router-link>
            <router-link to="/register" class="sidebar-item" :class="{'active':$route.path === '/register'}">注册账号</router-link>
          </template>

          <template v-else>
            <router-link to="/create" class="sidebar-item" :class="{'active':$route.path === '/create'}">
              {{ isEditMode ? '修改日记' : '开始记录' }}
            </router-link>
            <router-link to="/detail" class="sidebar-item" :class="{'active':$route.path === '/detail'}">日记详情</router-link>
            <a href="#" class="sidebar-item" @click="handleLogout">退出登录</a>
          </template>
        </div>
      </aside>

      <section class="main-content">
        <div class="diary-content">
          <!-- 顶部工具栏：日期、心情、天气在同一行 -->
          <div class="editor-toolbar">
            <div class="date-info">
              <span class="current-date">{{ currentDate }}</span>
            </div>
            
            <!-- 心情组件 -->
            <MoodPicker 
              :selected-mood="selectedMood"
              :show-mood-panel="showMoodPanel"
              :mood-icons="moodIcons"
              :get-mood-icon="getMoodIcon"
              @update:showMoodPanel="showMoodPanel = $event"
              @select-mood="selectMood"
            />

            <!-- 天气组件 -->
            <WeatherPicker 
              :selected-weather="selectedWeather"
              :show-weather-panel="showWeatherPanel"
              :weather-icons="weatherIcons"
              :get-weather-icon="getWeatherIcon"
              @update:showWeatherPanel="showWeatherPanel = $event"
              @select-weather="selectWeather"
            />
          </div>

          <div class="editor-container">
            <!-- 编辑器区域 -->
            <div class="editor-wrapper">
              <!-- 图片展示组件 -->
              <ImageUploader 
                :images="editorImages"
                @remove-image="removeEditorImage"
              />
              
              <!-- 空状态提示 -->
              <div class="empty-prompt" v-if="!hasContent && editorImages.length === 0 && !timeInfo && !locationInfo">
                今天有什么新鲜事吗？
              </div>
              
              <!-- 文字编辑区域 -->
              <div 
                ref="contentEditor" 
                contenteditable="true" 
                class="text-editor"
                :class="{ 
                  'has-images': editorImages.length > 0,
                  'has-content': hasContent || editorImages.length > 0 || timeInfo || locationInfo
                }"
                @focus="onEditorFocus"
                @blur="onEditorBlur"
                @input="onEditorInput"
                @paste="handlePaste"
                @keydown="onEditorKeydown"
              ></div>
              
              <!-- 签名组件 -->
              <SignatureArea 
                :time-info="timeInfo"
                :location-info="locationInfo"
                :time-icon="timeIcon"
                :location-icon="locationIcon"
              />
            </div>
            
            <!-- 底部工具栏组件 -->
            <FormatToolbar 
              :is-bold="isBold"
              :current-color="currentColor"
              :is-edit-mode="isEditMode"
              @apply-format="applyFormat"
              @update:currentColor="currentColor = $event"
              @apply-color="applyColor"
              @save="saveDiary"
              @insert-time="insertCurrentTime"
              @upload-image="triggerImageUpload"
              @show-location="showLocationInput"
            />
          </div>

          <!-- 位置输入模态框组件 -->
          <LocationModal 
            :show="showLocationModal"
            :model-value="locationInput"
            @update:modelValue="locationInput = $event"
            @confirm="insertLocation"
            @close="hideLocationInput"
          />
        </div>
      </section>

      <!-- 录音控制面板 -->
      <div v-if="showRecordingPanel" class="recording-panel">
        <div class="recording-status">
          <div class="recording-indicator"></div>
          <span class="recording-time-display">{{ recordingTimeDisplay }}</span>
        </div>
        <div class="recording-buttons">
          <button class="record-btn stop" @click="stopRecording">⏹️ 停止</button>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
// 导入组件
import MoodPicker from '@/components/common/MoodPicker.vue'
import WeatherPicker from '@/components/common/WeatherPicker.vue'
import ImageUploader from '@/components/common/ImageUploader.vue'
import SignatureArea from '@/components/common/SignatureArea.vue'
import FormatToolbar from '@/components/diary/FormatToolbar.vue'
import LocationModal from '@/components/common/LocationModal.vue'
import DiaryDB from '@/utils/db.js';

export default {
  // 注册组件
  components: {
    MoodPicker,
    WeatherPicker,
    ImageUploader,
    SignatureArea,
    FormatToolbar,
    LocationModal
  },
  data() {
    return {
      isCollapsed: false,
      isLoggedIn: false,
      showWeatherPanel: false,
      showMoodPanel: false,
      selectedWeather: 1,
      selectedMood: 42,
      content: '',
      hasContent: false,
      currentColor: '#000000',
      isBold: false,
      editorImages: [],
      // 位置输入相关
      showLocationModal: false,
      locationInput: '',
      // 时间和位置信息
      timeInfo: '',
      locationInfo: '',
      timeIcon: new URL('../../assets/tools-icons/time.png', import.meta.url).href,
      locationIcon: new URL('../../assets/tools-icons/dingwei.png', import.meta.url).href,
      // 录音相关
      showRecordingPanel: false,
      recordings: [],
      
      weatherIcons: Array.from({length: 19}, (_, i) => i + 1),
      moodIcons: Array.from({length: 45}, (_, i) => i + 1).filter(m => m !== 21),
      
      // 防抖定时器
      inputTimer: null,
      
      // 编辑模式相关
      isEditMode: false,
      editingId: null
    }
  },
  
  computed: {
    currentDate() {
      const now = new Date();
      return now.toLocaleDateString('zh-CN', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    }
  },
  
  methods: {
    toggleSidebar() { this.isCollapsed = !this.isCollapsed; },
    
    checkLoginStatus() {
      this.isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    },
    
    handleLogout() {
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('currentUser');
      localStorage.removeItem('loginTime');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      this.isLoggedIn = false;
      this.$router.push('/first');
    },
    
    getWeatherIcon(id) {
      return new URL(`../../assets/weather-icons/${id}.png`, import.meta.url).href;
    },
    
    getMoodIcon(id) {
      return new URL(`../../assets/images/${id}.png`, import.meta.url).href;
    },
    
    selectWeather(weather) {
      this.selectedWeather = weather;
      this.showWeatherPanel = false;
    },
    
    selectMood(mood) {
      this.selectedMood = mood;
      this.showMoodPanel = false;
    },
    
    // 初始化编辑器内容
    initEditorContent() {
      const editor = this.$refs.contentEditor;
      if (editor) {
        // 设置初始内容
        if (this.content) {
          editor.innerHTML = this.content;
        } else {
          editor.innerHTML = '';
        }
        
        // 检查是否有内容
        this.updateHasContent();
      }
    },
    
    // 更新是否有内容的标志
    updateHasContent() {
      const editor = this.$refs.contentEditor;
      if (editor) {
        const text = editor.innerText || '';
        this.hasContent = text.trim().length > 0;
      } else {
        this.hasContent = false;
      }
    },
    
    // 滚动到底部
    scrollToBottom() {
      this.$nextTick(() => {
        const editor = this.$refs.contentEditor;
        if (editor) {
          editor.scrollTop = editor.scrollHeight;
        }
      });
    },
    
    onEditorFocus() {
      // 聚焦时不做特殊处理
    },
    
    onEditorBlur() {
      // 失去焦点时更新内容
      const editor = this.$refs.contentEditor;
      if (editor) {
        this.content = editor.innerHTML;
        this.updateHasContent();
      }
    },
    
    onEditorInput() {
      // 使用防抖避免频繁更新
      if (this.inputTimer) {
        clearTimeout(this.inputTimer);
      }
      
      this.inputTimer = setTimeout(() => {
        const editor = this.$refs.contentEditor;
        if (editor) {
          // 直接获取innerHTML，不做额外处理
          this.content = editor.innerHTML;
          this.updateHasContent();
          this.updateFormatButtons();
        }
        this.inputTimer = null;
      }, 50);
    },
    
    onEditorKeydown(e) {
      // 可以在这里处理特殊按键
    },
    
    updateFormatButtons() {
      // 检查加粗状态
      const isBold = document.queryCommandState('bold');
      this.isBold = isBold;
    },
    
    applyFormat(format) {
      // 保存当前选区
      const selection = window.getSelection();
      const range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
      
      // 聚焦到编辑器
      const editor = this.$refs.contentEditor;
      if (editor) {
        editor.focus();
        
        // 恢复选区
        if (range) {
          selection.removeAllRanges();
          selection.addRange(range);
        }
        
        // 应用格式
        document.execCommand(format, false, null);
        
        // 更新内容
        this.content = editor.innerHTML;
        this.updateFormatButtons();
      }
    },
    
    applyColor() {
      // 保存当前选区
      const selection = window.getSelection();
      const range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
      
      // 聚焦到编辑器
      const editor = this.$refs.contentEditor;
      if (editor) {
        editor.focus();
        
        // 恢复选区
        if (range) {
          selection.removeAllRanges();
          selection.addRange(range);
        }
        
        // 应用颜色
        document.execCommand('foreColor', false, this.currentColor);
        
        // 更新内容
        this.content = editor.innerHTML;
      }
    },
    
    // 插入当前时间
    insertCurrentTime() {
      const now = new Date();
      const timeString = now.toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      
      this.timeInfo = timeString;
      
      // 聚焦到编辑器并滚动到底部
      this.$nextTick(() => {
        const editor = this.$refs.contentEditor;
        if (editor) {
          editor.focus();
          this.scrollToBottom();
        }
      });
    },
    
    showLocationInput(event) {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      
      this.showLocationModal = true;
      this.locationInput = '';
      
      setTimeout(() => {
        const input = document.querySelector('.location-input');
        if (input) input.focus();
      }, 50);
    },

    hideLocationInput() {
      this.showLocationModal = false;
      this.locationInput = '';
    },

    // 插入位置信息
    insertLocation() {
      if (!this.locationInput.trim()) return;
      
      this.locationInfo = this.locationInput.trim();
      this.hideLocationInput();
      
      // 聚焦到编辑器并滚动到底部
      this.$nextTick(() => {
        const editor = this.$refs.contentEditor;
        if (editor) {
          editor.focus();
          this.scrollToBottom();
        }
      });
    },

    triggerImageUpload() {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.multiple = true;
      input.onchange = this.handleImageUpload;
      input.click();
    },
    
    handleImageUpload(event) {
      const files = Array.from(event.target.files);
      
      // 处理每个文件
      const imagePromises = files.map(file => {
        return new Promise((resolve) => {
          if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
              resolve({
                file: file,
                url: e.target.result,
                name: file.name
              });
            };
            reader.readAsDataURL(file);
          } else {
            resolve(null);
          }
        });
      });
      
      Promise.all(imagePromises).then(results => {
        const validImages = results.filter(img => img !== null);
        
        // 将新图片添加到数组末尾（保持上传顺序）
        this.editorImages = [...this.editorImages, ...validImages];
        
        // 聚焦到编辑器
        this.$nextTick(() => {
          const editor = this.$refs.contentEditor;
          if (editor) {
            editor.focus();
          }
        });
      });
    },
    
    removeEditorImage(index) {
      this.editorImages.splice(index, 1);
    },
    
    handlePaste(event) {
      event.preventDefault();
      
      // 保存当前选区
      const selection = window.getSelection();
      const range = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
      
      const editor = this.$refs.contentEditor;
      if (editor) {
        editor.focus();
        
        // 恢复选区
        if (range) {
          selection.removeAllRanges();
          selection.addRange(range);
        }
        
        // 获取纯文本并插入
        const text = event.clipboardData.getData('text/plain');
        document.execCommand('insertText', false, text);
        
        // 更新内容
        this.content = editor.innerHTML;
        this.updateHasContent();
      }
    },
    
    // 加载日记用于编辑 - 重点保护，一字不改
// 加载日记用于编辑
// 加载日记用于编辑
async loadDiaryForEdit(editId) {
  const diaries = await DiaryDB.getAllDiaries();
  const diary = diaries.find(d => d.id === editId);
  
  if (diary) {
    this.isEditMode = true;
    this.editingId = editId;
    
    // 加载天气和心情
    this.selectedWeather = diary.weather;
    this.selectedMood = diary.mood;
    
    // 加载时间和位置
    this.timeInfo = diary.timeInfo || '';
    this.locationInfo = diary.locationInfo || '';
    
    // 加载图片
    if (diary.images && diary.images.length > 0) {
      this.editorImages = [...diary.images];
    }
    
    // 从 content 中提取纯文本内容
    if (diary.content) {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = diary.content;
      this.content = tempDiv.textContent || tempDiv.innerText || '';
      
      this.$nextTick(() => {
        const editor = this.$refs.contentEditor;
        if (editor) {
          editor.innerHTML = this.content;
          this.updateHasContent();
        }
      });
    }
  }
},
    
    // 保存日记 - 一字不改
    async saveDiary() {
      // 获取最新的编辑器内容
      const editor = this.$refs.contentEditor;
      if (editor) {
        this.content = editor.innerHTML;
        this.updateHasContent();
      }
      
      if (!this.hasContent && this.editorImages.length === 0) {
        alert('请先输入日记内容或上传图片！');
        return;
      }
      
      // 构建完整内容：图片 + 文字
      let fullContent = '';
      
      // 图片区域（保存时也保留图片信息）
      if (this.editorImages.length > 0) {
        fullContent += '<div class="diary-images-section">';
        fullContent += '<div class="diary-images-grid">';
        this.editorImages.forEach(image => {
          fullContent += `<div class="diary-image-item"><img src="${image.url}" alt="${image.name}"></div>`;
        });
        fullContent += '</div></div>';
      }
      
      // 文字内容
      if (this.content) {
        fullContent += `<div class="diary-text-content">${this.content}</div>`;
      }
      
      const diaryData = {
        id: this.isEditMode ? this.editingId : Date.now().toString(),
        date: new Date().toISOString(),
        weather: this.selectedWeather,
        mood: this.selectedMood,
        content: fullContent,
        timeInfo: this.timeInfo,
        locationInfo: this.locationInfo,
        images: this.editorImages.map(img => ({
          url: img.url,
          name: img.name
        })),
        recordings: this.recordings.map(rec => ({
          url: rec.url,
          duration: rec.duration
        })),
        createdAt: new Date().toISOString()
      };
      
      try {
        if (this.isEditMode) {
          // 编辑模式：先删除再添加
          await DiaryDB.deleteDiary(this.editingId);
        }
        
        await DiaryDB.saveDiary(diaryData);
        
        // 显示存储信息
        const storageInfo = await DiaryDB.getStorageInfo();
        console.log('存储状态:', storageInfo);
        
        alert(this.isEditMode ? '日记已修改！' : '日记已保存！');
        
        this.$nextTick(() => {
          this.$router.replace('/detail');
        });
      } catch (error) {
        console.error('保存失败:', error);
        alert('保存失败：' + error.message);
      }
    },
    
    resetForm() {
      this.content = '';
      this.hasContent = false;
      this.timeInfo = '';
      this.locationInfo = '';
      this.editorImages = [];
      this.isEditMode = false;
      this.editingId = null;
      
      const editor = this.$refs.contentEditor;
      if (editor) {
        editor.innerHTML = '';
      }
    },
    
    // 检查编辑模式
    checkEditMode() {
      const editId = this.$route.query.editId;
      if (editId) {
        this.loadDiaryForEdit(editId);
      }
    }
  },
  
  mounted() {
    this.checkLoginStatus();
    
    // 检查是否为编辑模式
    this.checkEditMode();
    
    // 初始化编辑器内容
    this.$nextTick(() => {
      this.initEditorContent();
    });
    
    document.addEventListener('click', (event) => {
      if (!event.target.closest('.weather-section')) {
        this.showWeatherPanel = false;
      }
      if (!event.target.closest('.mood-section')) {
        this.showMoodPanel = false;
      }
    });
  },
  
  beforeUnmount() {
    if (this.inputTimer) {
      clearTimeout(this.inputTimer);
    }
    
    if (this.recordingTimer) {
      clearInterval(this.recordingTimer);
    }
    
    if (this.recordings) {
      this.recordings.forEach(rec => {
        if (rec.url) {
          URL.revokeObjectURL(rec.url);
        }
      });
    }
    
    if (this.editorImages) {
      this.editorImages.forEach(img => {
        if (img.url && img.url.startsWith('blob:')) {
          URL.revokeObjectURL(img.url);
        }
      });
    }
  },

  watch: {
    // 当时间或位置信息变化时，滚动到底部
    timeInfo() {
      this.scrollToBottom();
    },
    locationInfo() {
      this.scrollToBottom();
    },
    // 当内容变化时，更新hasContent
    content() {
      this.updateHasContent();
    }
  }
}
</script>
<style scoped>
@import '../../assets/css/global-layout.css';

/* === 只保留 Create.vue 特有的样式 === */

.diary-content {
    padding: 20px;
    height: 100%;
    display: flex;
    flex-direction: column;
    width: 100%;
}

.editor-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 5px 10px 5px;
    position: relative;
    z-index: 100;
}

.date-info {
    font-size: 1.2rem;
    color: white;
    font-weight: 500;
    text-align: left;
    flex: 1;
}

.editor-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 10px;
    overflow: hidden;
    min-height: 500px;
    height: 70vh;
    max-height: 800px;
}

.editor-wrapper {
    flex: 1;
    display: flex;
    flex-direction: column;
    position: relative;
    height: 100%;
    overflow-y: auto;
    background: rgba(255, 255, 255, 0.1);
}

.empty-prompt {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: rgba(255, 255, 255, 0.6);
    font-size: 1.2rem;
    pointer-events: none;
    z-index: 5;
    text-align: center;
    width: 100%;
}

.text-editor {
    flex: 1;
    width: 100%;
    padding: 20px 40px 20px 40px;
    border: none;
    color: #333;
    font-size: 1.1rem;
    outline: none;
    overflow-y: visible;
    text-align: left;
    line-height: 1.6;
    resize: none;
    background: transparent;
    min-height: 200px;
}

.text-editor.has-images {
    padding-top: 10px;
}

.text-editor * {
    text-align: left;
}

.editor-wrapper::-webkit-scrollbar {
    width: 8px;
}

.editor-wrapper::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.1);
    border-radius: 4px;
}

.editor-wrapper::-webkit-scrollbar-thumb {
    background: rgba(120, 168, 252, 0.5);
    border-radius: 4px;
}

.editor-wrapper::-webkit-scrollbar-thumb:hover {
    background: rgba(120, 168, 252, 0.7);
}
</style>