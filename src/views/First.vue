<template>
<div class="time-capsule">
    <!-- 顶部标题 -->
    <header class="header">
      <p class="title">时光胶囊</p>
      <p class="tagline">记录不只是文字，更是当时的感受</p>
    </header>

    <!-- 主要内容区 -->
    <main class="main">
        <!-- 左侧可折叠侧边栏 -->
        <aside class="sidebar" :class="{ 'collapsed': isCollapsed }">
            <!-- collapsed': isCollapsed后面的isCollapsed为条件，为真时显示 -->
            <div class="sidebar-header">
                <h3 v-if="!isCollapsed">{{ isLoggedIn ? '欢迎您！' : '您好！' }}</h3>
                <button class="toggle-btn" @click="toggleSidebar">
                    {{ isCollapsed ? '→' : '←' }}
                </button>
            </div>
            
            <div class="sidebar-content" v-if="!isCollapsed">
                <!--!isCollapsed=true,显示侧边栏内容 -->
                <template v-if="!isLoggedIn">
                    <router-link to="/login" class="sidebar-item" 
                    :class="{'active':$route.path ==='/login'}">登录账号</router-link>
                    
                    <router-link to="/register" class="sidebar-item"
                    :class="{'active':$route.path === '/register'}">注册账号</router-link>
                </template>
                
                <template v-else>
                    <router-link to="/create" class="sidebar-item"
                    :class="{'active':$route.path === '/create'}">开始记录</router-link>               

                    <router-link to="/detail" class="sidebar-item"
                    :class="{'active':$route.path === '/detail'}">日记详情</router-link>
                    <a href="#" class="sidebar-item" @click="handleLogout">退出登录</a>
                </template>
            </div>
        </aside>

        <!-- 右侧主内容区 -->
        <section class="main-content">
      <div class="letter-header">
        <h2 class="letter-title">致亲爱的你</h2>
         <div class="love">💌</div>
      </div>
  <!-- 信件正文 -->
  <div class="letter-content">
    <p> 展信安。<br>
        在时光胶囊，我想邀请你把此刻的心情、未说出口的话，悄悄藏进<span class="heighlight" >时间</span>的褶皱里。⏳<br>
        不必急着回应，不必担心遗忘，我们会帮你妥帖保管，直到约定的那天，再将这份记忆<span class="heighlight"></span>完整归还。📦<br>
        也许是写给<span class="heighlight">未来的自己</span>,也许是留给重要的人,每一笔写下的文字,都是独属于你的<span class="heighlight">time stamp(时光印记)</span>。<br>
        <span class="heighlight">你的秘密</span>，只属于你。我们负责妥帖保管，直到你准备好再次开启。🔐<br>
        只有你拥有开启的密钥，让每一次倾诉都安心无虞。<br>
        无论是深夜的碎碎念🌙、旅行中的小确幸，还是对未来的期许，都值得被<span class="heighlight">认真收藏</span>。🌟<br>
        支持图片📷、语音🎙️与地点📍，让你的记忆<span class="heighlight">有色彩</span>、<span class="heighlight">有声音</span>，<span class="heighlight">有归处</span>，<span class="heighlight">鲜活如初</span>。<br>
        在这里，时间从未流逝，只为你封存当下。<br>
        当你在某天再次打开胶囊，会发现那些被妥善安放的瞬间，早已成为照亮当下的温暖星光。<br>
        愿你在时光胶囊里，写下温柔，收获回响 ✨<br>
        愿每一个moment(瞬间)都被好好珍藏，愿<span class="heighlight">未来的你</span>，依然能感受到此刻的温度。<br>
        <span class="heighlight2">—— 时光胶囊 伴你记录每一刻 ——</span>
        
      </p>
  </div>
    </section> 
        
    </main>
</div>
</template>

<script>
export default {
    data() {
        return {
            isCollapsed: false, //false代表没有被折叠，也就是展开状态
            isLoggedIn: false // 添加登录状态
        }
    },
    methods: {
    // 绑定了点击事件，点击后才会执行这个函数
        toggleSidebar() {
            this.isCollapsed = !this.isCollapsed;
        },
        checkLoginStatus() {
            // 检查登录状态
            this.isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        },
        handleLogout() {
            // 执行登出操作,删除key就行，不用删除value
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('currentUser');
            localStorage.removeItem('loginTime');
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            
            this.isLoggedIn = false;
            
            // 跳转到首页
            this.$router.push('/first');
        }
    },
    mounted() {
        // 页面加载时检查登录状态
        this.checkLoginStatus();
    },
    watch: {
        // 监听路由变化，更新登录状态
        $route() {
            this.checkLoginStatus();
        }
    }
}
</script>

<!-- 保持原有的 style 部分不变 -->

<style>
/* 全局 */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        html, body {
            width: 100%;
            height: 100%;
            overflow: hidden;
            font-size: 16px;
        }
     
        .time-capsule {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            display: flex;
            flex-direction: column;
background: linear-gradient(180deg, #4485fc 0%, #fffedf 100%) !important;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            text-align: center;
            padding: 10px;
        }
        /* 标题 */
        .header{
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            margin-top: 0.1vh;
        }
        .title {
        font-size: 1.5rem;
        font-weight: bold;
        background: linear-gradient(45deg, #fff, #e6f7ff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 0.2rem;
        }

        .tagline {
        font-size: 1rem;
        color: rgba(255, 255, 255, 0.9);
        font-style: italic;
        }

    .main {
        flex: 1;
        display: flex;
        min-height: 0; /* 重要：防止溢出 */
        margin: 10px;
        gap: 10px;
    }

/* 左侧侧边栏 */
.sidebar {
    width: 200px;
    min-width: 200px;
    background: rgba(230, 230, 230, 0.2);
    border-radius: 12px;
    backdrop-filter: blur(10px);
    display: flex;
    flex-direction: column;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    overflow: hidden; /* 防止内部内容溢出 */
}

/* 侧边栏收起状态 */
.sidebar.collapsed {
    width: 60px;
    min-width: 60px;
}

.sidebar-header {
    padding: 15px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 60px;
}

.sidebar-header h3 {
    margin: 0;
    font-size: 1rem;
    color: #ffffff;
    white-space: nowrap;
}

.toggle-btn {
   width: 10px; 
   height: 10px;
   background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px; /* 箭头稍大，更醒目 */
  color: #000000; /* 箭头颜色=项目主蓝色，贴合风格 */
  width: 20px; /* 固定尺寸，避免点击区域过小 */
  height:20px;
  outline: none; 
  
}

.toggle-btn:focus {
  outline: none !important; /* !important 确保优先级最高，不被浏览器默认样式覆盖 */
}

.sidebar-content {
    flex: 1;
    padding: 10px;
    overflow-y: auto; /* 允许内部滚动 */
    overflow-x: hidden; /* 隐藏水平滚动 */
}

/* 基础样式：文字下划线+淡蓝色，适配你的项目风格 */
.sidebar-item {
  display: block;
  padding: 12px 15px;
  margin-bottom: 8px;
  border-radius: 8px;
  color: #ffffff; /* 项目主蓝色，和整体风格统一 */
  text-decoration: underline; /* 核心：添加文字下划线 */
  text-underline-offset: 3px; /* 下划线与文字保持3px间距，避免贴字 */
  text-decoration-color: rgba(255, 255, 255, 0.5); /* 下划线用淡蓝色，不刺眼 */
  transition: all 0.2s;
  white-space: nowrap;
  cursor: pointer;
  text-decoration-thickness: 1px; /* 下划线粗细，可根据需要调整 */
}

/* 鼠标悬浮时：下划线和文字颜色加深，增强交互感 */
.sidebar-item:hover {
  color: #1a68e0;
  text-decoration-color: #1a68e0;
  transform: translateX(2px); /* 轻微右移，贴合你现有hover效果 */
}

/* 激活状态（当前页面）：保留下划线+淡蓝背景，突出显示 */
.sidebar-item.active {
  background: rgba(165, 188, 243, 0.2);
  color: #1a68e0;
  text-decoration: underline;
  text-decoration-color: #1a68e0;
  font-weight: 500;
}

/* 右侧主内容区 */
.main-content {
    flex: 1;
    min-width: 0; /* 重要：允许缩小 */
    background: rgba(230, 230, 230, 0.2);
    border-radius: 12px;
    backdrop-filter: blur(10px);
    display: flex;
    flex-direction: column;
    overflow: hidden; /* 防止溢出 */
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

/* 滚动条美化 */
.sidebar-content::-webkit-scrollbar {
    width: 6px;
}

.sidebar-content::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.02);
    border-radius: 3px;
}

.sidebar-content::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.1);
    border-radius: 3px;
}

.sidebar-content::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 0, 0, 0.15);
}
/* 父容器：精简无用属性，保留核心对齐逻辑 */
.letter-header {
    display: flex;
    /* flex-direction: row;  默认值，省略 */
    align-items: center; /* 核心：垂直居中 */
    /* text-align: left;    无意义，删除 */
    margin-left: 1.5rem;
    margin-top: 0.5rem;
    gap: 2px; /* 文字和图标之间的间距，保持你想要的 2px */
}

.letter-title {
  font-size: 2rem;
  font-weight: bold;
  letter-spacing: 2px; /* 保持你想要的字间距 */
  /* margin-bottom: 2px;  删除！避免文字向下偏移 */
  background: white;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  /* 可选：确保文字基线和容器对齐 */
  line-height: 1;
}

.love {
    font-size: 3rem;
    /* 可选微调：让图标视觉重心和文字完全对齐（根据实际图标调整） */
    vertical-align: middle;
    /* 可选：消除图标默认的行高影响 */
    line-height: 1;
}
    /* 信件正文容器 */
    .letter-content {
      text-align: left; /* 强制左对齐，覆盖任何默认居中样式 */
      color: #ffffff; /* 全局默认白色字体 */
      font-size: 1rem;
      line-height: 1.8; /* 行高更舒适，提升阅读体验 */
      letter-spacing: 0.5px; /* 轻微字间距，文字不拥挤 */
      margin-top: 20px; /* 清除默认外边距 */
      margin-left: 100px;
      padding: 0;
    }

    /* 段落样式 */

    /* 高光文字样式 - 纯色高光 */
    .heighlight {
      font-size: 1.5rem;
      font-weight: 400;
       color: #7aa0fa;
    }
    .heighlight2{
       color: #7aa0fa; 
    }

</style>