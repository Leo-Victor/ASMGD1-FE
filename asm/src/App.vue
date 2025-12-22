<script setup lang="ts">
import { ref, watch } from 'vue'; 
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
import MessengerMenu from './components/MessengerMenu.vue';
import ChatWindow from './components/ChatWindow.vue';
import { useAuth } from './stores/auth';
import { db, escapeEmail } from './firebase';
import { set, ref as dbRef } from "firebase/database"; 

// 1. Lấy trạng thái đăng nhập từ Store
const authStore = useAuth();

const isMessengerOpen = ref(false);
const activeChats = ref<any[]>([]); 
const minimizedChats = ref<any[]>([]); 

// 2. Đồng bộ User (Sửa lỗi TypeScript bằng cách ép kiểu an toàn)
const syncUserToFirebase = async () => {
  const user = authStore.user as any;
  if (user?.email) {
    const safeEmail = escapeEmail(user.email);
    const userData = {
      email: user.email,
      name: user.name || user.email.split('@')[0] || 'Người dùng',
      avatar: user.avatar || '',
      role: user.role || 'user',
      color: user.color || '#0084ff',
      lastLogin: Date.now()
    };
    try {
      await set(dbRef(db, 'users/' + safeEmail), userData);
    } catch (err) {
      console.error("❌ Lỗi đồng bộ Firebase:", err);
    }
  }
}

// 3. Theo dõi trạng thái đăng nhập để dọn dẹp chat
watch(() => authStore.isAuthenticated, (newVal) => {
  if (newVal) {
    syncUserToFirebase();
  } else {
    activeChats.value = [];
    minimizedChats.value = [];
    isMessengerOpen.value = false;
  }
}, { immediate: true });

// 4. Logic Chat
const openChat = (friend: any) => {
  minimizedChats.value = minimizedChats.value.filter(c => c.id !== friend.id);
  if (!activeChats.value.find(c => c.id === friend.id)) {
    if (activeChats.value.length >= 3) activeChats.value.shift();
    activeChats.value.push(friend);
  }
  isMessengerOpen.value = false;
};

const minimizeChat = (friend: any) => {
  activeChats.value = activeChats.value.filter(c => c.id !== friend.id);
  if (!minimizedChats.value.find(c => c.id === friend.id)) {
    minimizedChats.value.push(friend);
  }
};

const toggleMessengerMenu = () => {
  isMessengerOpen.value = !isMessengerOpen.value;
};
</script>

<template>
  <div id="app" class="app-layout">
    
    <Header @toggle-messenger="toggleMessengerMenu" /> 
    
    <Transition name="fade-slide">
      <div v-if="authStore.isAuthenticated && isMessengerOpen" class="messenger-dropdown-container">
         <MessengerMenu @select-friend="openChat" />
      </div>
    </Transition>

    <main class="user-main-content container py-4">
      <router-view /> 
    </main>

    <template v-if="authStore.isAuthenticated">
      <div class="chat-container-fixed">
        <div v-for="friend in activeChats" :key="friend.id" class="chat-window-wrapper">
          <ChatWindow :friend="friend" @close="minimizeChat(friend)" />
        </div>
      </div>

      <div class="bubble-container-fixed">
        <div v-for="friend in minimizedChats" :key="friend.id" class="chat-bubble-wrapper position-relative">
          <div class="chat-bubble shadow-lg" :style="{ backgroundColor: friend.color || '#0084ff' }" @click="openChat(friend)">
            <img v-if="friend.avatar && friend.avatar.includes('data')" :src="friend.avatar" class="bubble-img">
            <span v-else>{{ (friend.name || 'U').charAt(0).toUpperCase() }}</span>
            <span class="online-dot"></span>
          </div>
          <button class="btn-close-bubble" @click.stop="minimizedChats = minimizedChats.filter(c => c.id !== friend.id)">×</button>
        </div>
      </div>
    </template>

    <Footer /> 
  </div>
</template>

<style>
/* 1. Reset & Layout tổng quát */
body { margin: 0; padding: 0; background-color: #f0f2f5; font-family: sans-serif; }
.app-layout { min-height: 100vh; display: flex; flex-direction: column; position: relative; }

/* 2. Fix nội dung không bị Header (sticky-top) che */
.user-main-content {
  margin-top: 65px; /* Chiều cao thanh Header + khoảng cách */
  flex: 1;
}

/* 3. Khung chat dropdown (Phía bên phải dưới icon) */
.messenger-dropdown-container {
  position: fixed;
  top: 60px;
  right: 20px;
  z-index: 1060;
  width: 360px;
  max-height: 80vh;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.15);
  overflow: hidden;
  border: 1px solid #ddd;
}

/* 4. Chat Bubbles & Windows */
.chat-container-fixed { 
  position: fixed; bottom: 0; right: 100px; 
  display: flex; flex-direction: row-reverse; 
  gap: 15px; align-items: flex-end; z-index: 2000; 
  pointer-events: none; 
}
.chat-window-wrapper { pointer-events: auto; width: 330px; }
.bubble-container-fixed { position: fixed; bottom: 20px; right: 20px; z-index: 2000; display: flex; flex-direction: column; gap: 10px; }
.chat-bubble { width: 50px; height: 50px; border-radius: 50%; overflow: hidden; cursor: pointer; border: 2px solid white; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; }
.bubble-img { width: 100%; height: 100%; object-fit: cover; }
.btn-close-bubble { position: absolute; top: -5px; right: -5px; border-radius: 50%; width: 20px; height: 20px; background: #eee; border: 1px solid #ccc; font-size: 12px; display: flex; align-items: center; justify-content: center; cursor: pointer; }

/* 5. Hiệu ứng chuyển động */
.fade-slide-enter-active, .fade-slide-leave-active { transition: all 0.25s ease-out; }
.fade-slide-enter-from, .fade-slide-leave-to { opacity: 0; transform: translateY(-10px); }
</style>