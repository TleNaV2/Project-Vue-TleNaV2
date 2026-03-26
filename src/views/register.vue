<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card shadow-lg p-5">
          <h2 class="text-center mb-4 fw-bold">Register</h2>

          <div class="mb-3 d-flex justify-content-between align-items-center">
            <div v-if="isLoggedIn" class="text-success">เข้าสู่ระบบแล้ว: {{ currentUser }}</div>
            <button v-if="isLoggedIn" class="btn btn-outline-danger btn-sm" @click="handleLogout">Log out</button>
          </div>

          <form @submit.prevent="handleRegister">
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
              <label for="email" class="form-label">Email</label>
              <input 
                v-model="form.email" 
                type="email" 
                class="form-control" 
                id="email" 
                placeholder="Enter email"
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

            <div class="mb-3">
              <label for="confirm_password" class="form-label">Confirm Password</label>
              <input 
                v-model="form.confirmPassword" 
                type="password" 
                class="form-control" 
                id="confirm_password" 
                placeholder="Confirm password"
                required
              >
            </div>

            <button type="submit" class="btn btn-success w-100 fw-bold">
              Register
            </button>
          </form>

          <hr class="my-4">
          <p class="text-center">
            Already have an account? 
            <router-link to="/login" class="text-decoration-none text-primary fw-bold">
              Login here
            </router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isLoggedIn = ref(localStorage.getItem('username') ? true : false)
const currentUser = ref(localStorage.getItem('username') || '')
const form = ref({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const handleRegister = () => {
  if (form.value.password !== form.value.confirmPassword) {
    alert('Passwords do not match!')
    return
  }

  if (!form.value.username || !form.value.email || !form.value.password) {
    alert('Please fill in all fields')
    return
  }

  alert(`Welcome ${form.value.username}! Registration successful!`)
  router.push('/login')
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

.btn-success {
  background: linear-gradient(135deg, #28a745, #20c997);
  border: none;
  border-radius: 8px;
  padding: 10px;
  font-size: 1.1rem;
  transition: 0.3s;
}

.btn-success:hover {
  background: linear-gradient(135deg, #218838, #1aa179);
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.form-control, .form-control:focus {
  border-radius: 8px;
  border: 1px solid #ddd;
  padding: 12px;
}

.form-control:focus {
  border-color: #28a745;
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
}
</style>
