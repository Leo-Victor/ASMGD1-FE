<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useAuth } from '../stores/auth';
import { db } from '../firebase';
import { ref as dbRef, onValue } from "firebase/database";
import FindFriendModal from './FindFriendModal.vue'; 

const authStore = useAuth();
// FIX: Truy cập trực tiếp để tránh lỗi ComputedRef
const currentUser = authStore.user; 

const searchQuery = ref('');
const showFindFriend = ref(false);
const friendsList = ref<any[]>([]); 

const emit = defineEmits(['select-friend']);

const escapeEmail = (email: string) => email.replace(/\./g, ',');

onMounted(() => {
  if (currentUser.value.email) {
    const myEmailKey = escapeEmail(currentUser.value.email);
    const friendsPath = dbRef(db, `friends/${myEmailKey}`);
    
    onValue(friendsPath, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        // Lọc sạch dữ liệu để tránh "chữ tùm lum"
        friendsList.value = Object.keys(data).map(key => ({
          name: data[key].name || 'Người dùng',
          email: data[key].email || '',
          avatar: data[key].avatar || 'U',
          color: data[key].color || '#0d6efd',
          id: data[key].email 
        }));
      } else {
        friendsList.value = [];
      }
    });
  }
});

const filteredFriends = computed(() => {
  return friendsList.value.filter(friend => 
    friend.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    friend.email.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const selectFriend = (friend: any) => {
  emit('select-friend', friend);
};
</script>

<template>
  <div class="messenger-menu shadow-lg border">
    <div class="header-section p-3 border-bottom d-flex justify-content-between align-items-center bg-white sticky-top">
      <h5 class="fw-bold mb-0 text-dark">Đoạn chat</h5>
      <button class="btn btn-sm btn-primary rounded-pill px-3 fw-bold" @click="showFindFriend = true">
        <i class="bi bi-person-plus-fill"></i> Thêm bạn
      </button>
    </div>

    <div class="search-section p-2 bg-white">
      <div class="position-relative">
        <i class="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
        <input v-model="searchQuery" type="text" class="form-control rounded-pill ps-5 bg-light border-0 py-2" placeholder="Tìm người liên hệ...">
      </div>
    </div>

    <div class="friend-list custom-scrollbar flex-grow-1 overflow-auto">
      <div v-if="friendsList.length === 0" class="text-center p-5 text-muted">
        <i class="bi bi-people fs-1 mb-2 d-block"></i>
        <p class="small mb-1">Chưa có đoạn chat nào.</p>
      </div>

      <div 
        v-for="friend in filteredFriends" 
        :key="friend.id" 
        class="friend-item d-flex align-items-center p-2 mx-2 rounded cursor-pointer mb-1"
        @click="selectFriend(friend)"
      >
        <div class="avatar-circle me-3" :style="{ backgroundColor: friend.color }">
          {{ friend.avatar }}
        </div>
        
        <div class="flex-grow-1" style="min-width: 0;">
          <div class="fw-bold text-dark text-truncate">{{ friend.name }}</div>
          <div class="small text-muted text-truncate">{{ friend.email }}</div>
        </div>
        
        <div class="online-status ms-2"></div>
      </div>
    </div>

    <FindFriendModal v-if="showFindFriend" @close="showFindFriend = false" />
  </div>
</template>

<style scoped>
.messenger-menu {
  width: 360px; height: 550px; background: white; border-radius: 12px;
  display: flex; flex-direction: column; overflow: hidden;
}
.friend-item:hover { background-color: #f2f3f5; }
.avatar-circle {
  width: 48px; height: 48px; min-width: 48px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: white; font-weight: 700; font-size: 1.1rem;
}
.text-truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.online-status { width: 12px; height: 12px; background-color: #31a24c; border-radius: 50%; border: 2px solid white; flex-shrink: 0; }
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #bcc0c4; border-radius: 10px; }
</style>