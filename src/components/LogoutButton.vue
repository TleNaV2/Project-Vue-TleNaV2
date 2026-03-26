<template>
  <div class="logout-box mb-3">
    <span class="user-label">เข้าสู่ระบบแล้ว: {{ user || 'Guest' }}</span>
    <button class="btn btn-danger btn-sm" @click="$emit('logout')">Log out</button>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  user: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.logout-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border: 1px solid #e6e6e6;
  border-radius: 8px;
  background: #f8f9fa;
}
.user-label {
  font-weight: 600;
}
.btn-danger {
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 0.85rem;
}
</style>
