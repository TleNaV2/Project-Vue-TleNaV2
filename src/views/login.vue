<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card shadow-lg p-5">
          <h2 class="text-center mb-4 fw-bold">Login</h2>

          <LogoutButton :user="currentUser || 'Guest'" @logout="handleLogout" />

          <form @submit.prevent="handleLogin">
            <div class="mb-3">
              <label for="username" class="form-label">Username</label>
              <input 
                v-model="form.username" 
                type="text" 
                class="form-control" 
                id="username" 
                placeholder="Enter username"
                required
              >
            </div>

            <div class="mb-3">
              <label for="password" class="form-label">Password</label>
              <input 
                v-model="form.password" 
                type="password" 
                class="form-control" 
                id="password" 
                placeholder="Enter password"
                required
              >
            </div>

            <div class="mb-3 form-check">
              <input 
                v-model="form.rememberMe" 
                type="checkbox" 
                class="form-check-input" 
                id="rememberMe"
              >
              <label class="form-check-label" for="rememberMe">
                Remember me
              </label>
            </div>

            <button type="submit" class="btn btn-primary w-100 fw-bold">
              Login
            </button>
          </form>

          <hr class="my-4">
          <p class="text-center">
            Don't have an account? 
            <router-link to="/register" class="text-decoration-none text-success fw-bold">
              Register here
            </router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import LogoutButton from '../components/LogoutButton.vue'

const router = useRouter()
const currentUser = ref(localStorage.getItem('username') || '')
const isLoggedIn = computed(() => currentUser.value.trim() !== '')
const form = ref({
  username: '',
  password: '',
  rememberMe: false
})

const handleLogin = () => {
  if (!form.value.username || !form.value.password) {
    alert('Please fill in all fields')
    return
  }

  alert(`Welcome back, ${form.value.username}!`)

  if (form.value.rememberMe) {
    localStorage.setItem('username', form.value.username)
  } else {
    localStorage.removeItem('username')
  }

  isLoggedIn.value = true
  currentUser.value = form.value.username

  router.push('/')
}

const handleLogout = () => {
  localStorage.removeItem('username')
  isLoggedIn.value = false
  currentUser.value = ''
  alert('You have been logged out.')
  router.push('/login')
}
</script>

<style scoped>
.card {
  border-radius: 15px;
  border: none;
}

.btn-primary {
  background: linear-gradient(135deg, #007bff, #0056b3);
  border: none;
  border-radius: 8px;
  padding: 10px;
  font-size: 1.1rem;
  transition: 0.3s;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #0056b3, #004085);
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.form-control, .form-control:focus {
  border-radius: 8px;
  border: 1px solid #ddd;
  padding: 12px;
}

.form-control:focus {
  border-color: #007bff;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

.form-check-input:checked {
  background-color: #007bff;
  border-color: #007bff;
}
</style>
