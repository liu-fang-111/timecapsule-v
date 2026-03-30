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
            <router-link to="/create" class="sidebar-item" :class="{'active':$route.path === '/create'}">开始记录</router-link>
            <router-link to="/detail" class="sidebar-item active" :class="{'active':$route.path === '/detail'}">日记详情</router-link>
            <a href="#" class="sidebar-item" @click="handleLogout">退出登录</a>
          </template>
        </div>
      </aside>

      <div class="content">
        <!-- 搜索栏组件 -->
        <DiarySearchBar 
          :search-text="searchText"
          :search-icon="searchIcon"
          @update:searchText="searchText = $event"
        />

        <!-- 日记列表 -->
        <div class="diary-list">
          <div 
            v-for="diary in filteredDiaries" 
            :key="diary.id" 
            class="diary-item"
          >
            <!-- 顶部工具栏组件 -->
            <DiaryToolbar 
              :date="diary.date"
              :mood="diary.mood"
              :weather="diary.weather"
              :get-mood-icon="getMoodIcon"
              :get-weather-icon="getWeatherIcon"
            />

            <!-- 日记内容区域 -->
            <div class="diary-content-wrapper">
              <!-- 图片展示组件 -->
              <DiaryImages 
                :images="diary.images"
                @view-image="viewImage"
              />
              
              <!-- 文字内容区域 -->
              <div class="diary-text-content" v-html="filterContentWithoutImages(diary.content)"></div>
              
              <!-- 签名组件 -->
              <DiarySignature 
                :time-info="diary.timeInfo"
                :location-info="diary.locationInfo"
                :time-icon="timeIcon"
                :location-icon="locationIcon"
              />
            </div>

            <!-- 操作按钮组件 -->
            <DiaryActions 
              :edit-icon="editIcon"
              :delete-icon="deleteIcon"
              @edit="editDiary(diary)"
              @delete="deleteDiary(diary)"
            />
          </div>

          <!-- 无搜索结果提示 -->
          <div v-if="filteredDiaries.length === 0" class="no-results">
            <p>没有找到匹配的日记</p>
          </div>
        </div>

        <!-- 图片查看模态框组件 -->
        <ImageModal 
          :show="!!selectedImage"
          :image="selectedImage"
          @close="selectedImage = null"
        />
      </div>
    </main>
  </div>
</template>

<script>
import DiaryDB from '@/utils/db.js';
import DiarySearchBar from '@/components/diary/DiarySearchBar.vue';
import DiaryToolbar from '@/components/diary/DiaryToolbar.vue';
import DiaryImages from '@/components/diary/DiaryImages.vue';
import DiarySignature from '@/components/diary/DiarySignature.vue';
import DiaryActions from '@/components/diary/DiaryActions.vue';
import ImageModal from '@/components/common/ImageModal.vue';

export default {
  name: 'DiaryDetail',
  components: {
    DiarySearchBar,
    DiaryToolbar,
    DiaryImages,
    DiarySignature,
    DiaryActions,
    ImageModal
  },
  data() {
    return {
      searchText: '',
      selectedImage: null,
      diaries: [],
      isCollapsed: false,
      isLoggedIn: false,
      searchIcon: new URL('../../assets/details-icons/search.png', import.meta.url).href,
      editIcon: new URL('../../assets/details-icons/edit.png', import.meta.url).href,
      deleteIcon: new URL('../../assets/details-icons/delete.png', import.meta.url).href,
      timeIcon: new URL('../../assets/tools-icons/time.png', import.meta.url).href,
      locationIcon: new URL('../../assets/tools-icons/dingwei.png', import.meta.url).href
    }
  },
  computed: {
    filteredDiaries() {
      if (!this.searchText.trim()) {
        return this.diaries
      }
      
      const searchTerm = this.searchText.toLowerCase()
      return this.diaries.filter(diary => {
        const textContent = diary.content ? diary.content.replace(/<[^>]*>/g, '') : ''
        if (textContent.toLowerCase().includes(searchTerm)) return true
        if (diary.locationInfo && diary.locationInfo.toLowerCase().includes(searchTerm)) return true
        if (diary.date) {
          const dateStr = new Date(diary.date).toLocaleDateString('zh-CN')
          if (dateStr.includes(searchTerm)) return true
        }
        return false
      })
    }
  },
  mounted() {
    this.checkLoginStatus()
    this.loadDiaries()
  },
  methods: {
    checkLoginStatus() {
      const token = localStorage.getItem('token')
      const user = localStorage.getItem('user')
      this.isLoggedIn = !!(token && user)
    },

    toggleSidebar() {
      this.isCollapsed = !this.isCollapsed
    },

    handleLogout() {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      localStorage.removeItem('isLoggedIn')
      this.$router.push('/login')
    },

    async loadDiaries() {
      try {
        this.diaries = await DiaryDB.getAllDiaries();
      } catch (error) {
        console.error('加载日记失败:', error);
        alert('加载日记失败：' + error.message);
      }
    },

    async deleteDiary(diary) {
      if (confirm('确定要删除这篇日记吗？')) {
        try {
          await DiaryDB.deleteDiary(diary.id);
          await this.loadDiaries();
        } catch (error) {
          console.error('删除失败:', error);
          alert('删除失败：' + error.message);
        }
      }
    },

    getMoodIcon(mood) {
      return new URL(`../../assets/images/${mood}.png`, import.meta.url).href
    },

    getWeatherIcon(weatherId) {
      return new URL(`../../assets/weather-icons/${weatherId}.png`, import.meta.url).href
    },

    filterContentWithoutImages(htmlContent) {
      if (!htmlContent) return ''
      return htmlContent
        .replace(/<div[^>]*class="[^"]*diary-images-section[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '')
        .replace(/<div[^>]*class="[^"]*diary-images-grid[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '')
        .replace(/<div[^>]*class="[^"]*diary-image-item[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '')
        .replace(/<img[^>]*>/gi, '')
    },

    editDiary(diary) {
      this.$router.push({
        name: 'Create',
        query: { editId: diary.id }
      })
    },

    viewImage(image) {
      this.selectedImage = image
    }
  }
}
</script>

<style scoped>
@import '../../assets/css/global-layout.css';

.content {
  flex: 1;
  min-width: 0;
  margin-right: 100px;
  background: rgba(230, 230, 230, 0.2);
  border-radius: 12px;
  backdrop-filter: blur(10px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  position: relative;
}

.diary-list {
  flex: 1;
  padding: 80px 20px 20px 20px;
  overflow-y: auto;
}

.diary-item {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  margin-bottom: 25px;
  padding: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.diary-item:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-2px);
}

.diary-content-wrapper {
  display: flex;
  flex-direction: column;
  position: relative;
}

.diary-text-content {
  padding: 0 0 15px 0;
  color: rgb(102, 102, 102);
  font-size: 1.2rem;
  line-height: 1.6;
  text-align: left;
  min-height: 100px;
}

.no-results {
  text-align: center;
  padding: 60px 20px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
}

@media (max-width: 768px) {
  .main {
    flex-direction: column;
  }
  
  .sidebar {
    width: 100%;
    margin-bottom: 20px;
  }
  
  .diary-list {
    margin-top: 100px;
  }
  
  .diary-item {
    padding: 15px;
  }
}
</style>