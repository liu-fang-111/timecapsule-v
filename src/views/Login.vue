<template>
    <div class="time-capsule">
        <!-- 顶部标题 -->
        <header class="header">
            <p class="title">时光胶囊</p>
            <p class="tagline">记录不只是文字，更是当时的感受</p>
        </header>
        <!-- 主内容区 -->
        <main class="main">
            <!-- 左侧可折叠侧边栏 -->
            <aside class="sidebar" :class="{ 'collapsed': iscollapsed }">
                <div class="sidebar-header">
                    <h3 v-if="!iscollapsed">您好</h3>
                    <button class="toggle-btn" @click="toggleSidebar">
                        {{ iscollapsed ? '→' : '←' }}
                    </button>
                </div>

                <!-- 侧边栏内容 -->
                <div class="sidebar-content" v-if="!iscollapsed">
                    <router-link to="/login" class="sidebar-item active">登录账号</router-link>
                    <router-link to="/register" class="sidebar-item ">注册账号</router-link>
                    <router-link to="/first" class="sidebar-item ">返回首页</router-link>

                </div>
            </aside>
            <!-- 右侧主内容区 -->
            <section class="main-content">
                <div class="login-container">
                    <h2 class="login-title">登录账号</h2>
                    <form @submit.prevent="handleLogin" class="login-form">
                        <p class="error-message" v-if="error">{{ error }}</p>
                        <div class="form-group">

                            <input type="text" v-model="username" class="form-input" placeholder="请输入用户名">
                        </div>
                        <div class="form-group">

                            <input type="password" v-model="password" class="form-input" placeholder="请输入密码">

                        </div>
                        <button type="submit" class="submit-btn">登录</button>
                    </form>
                    <p class="login-tip">还没有账号？
                        <router-link to="/register" class="register">去注册</router-link>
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
            iscollapsed: false,
            username: '',
            password: '',
            error: ''  // 添加错误提示,账号or密码错误
        }
    },
    methods: {
        toggleSidebar() {
            this.iscollapsed = !this.iscollapsed;
        },

        handleLogin() {
            // 清空错误提示
            this.error = '';

            // 基础验证
            if (!this.username || !this.password) {
                this.error = '请输入用户名和密码';
                return;
            }

            // 获取已注册的用户列表
            const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');

            // 查找用户
            const user = registeredUsers.find(u => u.username === this.username && u.password === this.password);
            if (user) {
                // 登录成功
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('currentUser', JSON.stringify({
                    username: user.username,
                    createdAt: user.createdAt
                }));
                localStorage.setItem('loginTime', new Date().toISOString());
                localStorage.setItem('token', 'from server');
                localStorage.setItem('user', JSON.stringify({ username: user.username }));

                alert(`登录成功！欢迎回来 ${this.username}`);
                // 修改这里：跳转到首页而不是创建页
                this.$router.push('/first');
            } else {
                // 登录失败
                this.error = '用户名或密码错误';

                // 检查是否是用户未注册
                const isUserRegistered = registeredUsers.some(u => u.username === this.username);
                if (isUserRegistered) {
                    this.error = '密码错误';
                } else {
                    this.error = '该用户未注册，请先注册';
                }
            }
        }
    },
    mounted() {
        // 如果已经登录，直接跳转到首页
        if (localStorage.getItem('isLoggedIn') === 'true') {
            this.$router.push('/first');
        }
    }
}
</script>

<!-- 保持样式不变 -->

<style>
@import '../assets/css/global-layout.css';

/* 登录容器 */
.login-container {

    padding: 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: rgba(250, 250, 250, 0.4);
    color: white;
    width: 450px;
    /* 正方形宽度，可根据需求调整 */
    height: 450px;
    /* 和宽度一致，形成正方形 */
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 12px;
    box-shadow: inset 0 0 8px rgba(255, 255, 255, 0.1);
}

/* 登录账号 */
.login-title {
    font-size: 2rem;
    margin-bottom: 20px;
    text-align: center;
}

/* 表单样式 */
.login-form {
    width: 100%;
    max-width: 3200px;
}

/* 表单容器 */
.form-group {
    margin-bottom: 20px;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 20px;
}

/* 输入 */
.form-input {
    width: 100%;
    padding: 12px 12px;
    border: 2px solid rgba(255, 255, 255, 0.5);
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.1);
    font-size: 1rem;
    outline: none;

}

/* 点击输入框动画 */
.form-input:focus {
    border-color: #78a8fc;
}

/* 登录按钮 */
.submit-btn {
    width: 100%;
    pad: 12px;
    background: linear-gradient(135deg, #97abfa, #d1abf8);
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 1.2rem;
    font-weight: 500;

}

.submit-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    outline: none;
}

.submit-btn:focus {
    outline: none;
    box-shadow: 0 0 8px rgba(230, 235, 254, 0.6);
}

/* 按钮最下面一行小字 */
.login-tip {
    font-size: 17px;
    margin-top: 20px;
    color: rgba(255, 255, 255, 0.8);
    text-align: center;
}

.register {
    color: #78a8fc;
    text-decoration: none;
    font-weight: 500;

}

.register:hover {
    text-decoration: underline;
}
</style>