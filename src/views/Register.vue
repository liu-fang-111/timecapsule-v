<template>
    <!-- 注册页 -->
<div  class="time-capsule">
        <!-- 顶部标题 -->
    <header class="header">
      <p class="title">时光胶囊</p>
      <p class="tagline">记录不只是文字，更是当时的感受</p>
    </header>
    <!-- 主内容区 -->
     <main class="main">
        <!-- 左侧可折叠侧边栏 -->
        <aside class="sidebar" :class="{'collapsed': iscollapsed}">
            <div class="sidebar-header">
                <h3 v-if="!iscollapsed">您好</h3>
                <button class="toggle-btn" @click="toggleSidebar">
                    {{ iscollapsed ? '→' : '←'}}
                </button>
            </div>
        
            <!-- 侧边栏内容 -->
             <div class="sidebar-content" v-if="!iscollapsed">
                <router-link to="/register" class="sidebar-item " >注册账号</router-link>
                <router-link to="/login" class="sidebar-item active" >登录账号</router-link>
                <router-link to="/first" class="sidebar-item " >返回首页</router-link>

             </div>
        </aside>
             <!-- 右侧主内容区 -->
              <section class="main-content">
                <div class="login-container">
                <h2 class="login-title">注册账号</h2>
                <form @submit.prevent="handleRegister" class="login-form">

                    <div class="form-group">
                     <input type="text" v-model="username" class="form-input"  placeholder="请输入注册账号,仅支持字母,数字,下划线" >
                    </div>
                    
                    <div class="form-group">
                     <input type="password" v-model="confirmPassword" class="form-input" placeholder="请输入密码">
                    </div>

                    <div class="form-group">
                     <input type="password" v-model="password" class="form-input" placeholder="请再次输入密码">
                    </div>

                    <button type="submit" class="submit-btn">注册</button>
                </form>
                <p class="register-tip">已账号？
                    <router-link to="/login" class="login">去登录</router-link>
                </p>
                </div>
         </section>
</main>

</div>
</template>

<script>
export default{
    data(){
        return{
           iscollapsed : false,
           username:'',
           password:'',
           confirmPassword:''
        }
    },
    methods:{
        toggleSidebar(){
            this.iscollapsed = !this.iscollapsed;
        },
        
handleRegister() {
    // 1. 用户名格式验证
    //定义规则：用户名只能是字母、数字、下划线
    const usernameRegex = /^[a-zA-Z0-9_]+$/;
    //校验：输入的用户名是否违反这个规则
    if (!usernameRegex.test(this.username)) {
        // 违反规则就弹提示，并且终止执行
        alert('用户名只能包含字母、数字和下划线');
         this.username = '';
        return;
    }
    
    // 2. 用户名长度验证
    if (this.username.length < 3) {
        alert('用户名长度不能少于3位');
        return;
    }
    
    // 3. 密码长度验证
    if (this.password.length < 6) {
        alert('密码长度不能少于6位');
        return;
    }
    
    // 4. 密码一致性验证
    if (this.password !== this.confirmPassword) {
        alert('两次输入的密码不一致');
        this.password = '';
        this.confirmPassword = '';
        return;


        
    }
    
    // 5. 密码强度验证（可选）
    if (!/[0-9]/.test(this.password) || !/[a-zA-Z]/.test(this.password)||!/[_]/.test(this.password)) {
        alert('密码应包含字母和数字和下划线');
        return;
    }
    
    // 6. 保存注册信息（模拟后端注册）
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    // 检查用户名是否已存在
    if (registeredUsers.some(user => user.username === this.username)) {
        alert('该用户名已被注册');
        return;
    }
    
    // 添加新用户
    const newUser = {
        username: this.username,
        password: this.password, // 实际项目中密码应该加密
        createdAt: new Date().toISOString()
    };
    
    registeredUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    
    // 注册成功后的处理 - 直接登录并跳转
    alert('注册成功！已自动登录');
    
    // 设置登录状态
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', JSON.stringify({
        username: this.username,
        createdAt: new Date().toISOString()
    }));
    localStorage.setItem('loginTime', new Date().toISOString());
    localStorage.setItem('token', 'from server');
    localStorage.setItem('user', JSON.stringify({ username: this.username }));
    
    // 直接跳转到首页（而不是创建页）
    this.$router.push('/first');
}

}
        }
  

</script>

<style>
@import '../assets/css/global-layout.css';
    /* 登录容器 */
 .login-container{

    padding: 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: rgba(250, 250, 250, 0.4);
    color: white;
    width: 450px; /* 正方形宽度，可根据需求调整 */
    height: 450px; /* 和宽度一致，形成正方形 */
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 12px;
    box-shadow: inset 0 0 8px rgba(255, 255, 255, 0.1);
}
/* 登录账号 */
.login-title{
    font-size: 2rem;
    margin-bottom: 20px;
    text-align: center;
}
/* 表单样式 */
.login-form{
    width: 100%;
    max-width: 320px;
}
/* 表单容器 */
.form-group{
    margin-bottom: 20px;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap:20px;
}
/* 输入 */
.form-input{
    width: 100%;
    padding: 12px 12px;
    border: 2px solid rgba(255,255,255,0.5);
    border-radius: 10px;
     background: rgba(255, 255, 255, 0.1);
     font-size: 1rem;
     outline: none;
    
     }
     /* 点击输入框动画 */
     .form-input:focus{
        border-color:  #78a8fc;
     }
     /* 登录按钮 */
     .submit-btn{
        width: 100%;
        pad: 12px;
        background: linear-gradient(135deg, #97abfa, #d1abf8);
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 1.2rem;
        font-weight: 500;

     }

     .submit-btn:hover{
         transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2); 
        outline: none; 
     }
     .submit-btn:focus {
        outline: none;
        box-shadow: 0 0 8px rgba(230, 235, 254, 0.6);
}
/* 按钮最下面一行小字 */
.register-tip {
    font-size: 17px;
  margin-top: 20px;
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
}
.login {
  color: #78a8fc;
  text-decoration: none;
  font-weight: 500;

}
.login:hover {
  text-decoration: underline;
}

</style>