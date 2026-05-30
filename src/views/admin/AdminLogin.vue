<template>
  <main class="section">
    <div class="container" style="max-width:480px;">
      <form class="card form-grid" @submit.prevent="login">
        <h2>Admin Login</h2>
        <input class="input" v-model="form.email" type="email" placeholder="Email" required>
        <input class="input" v-model="form.password" type="password" placeholder="Password" required>
        <button class="btn">Login</button>
        <p v-if="error" class="error">{{ error }}</p>
      </form>
    </div>
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const auth = useAuthStore()
const error = ref('')
const form = reactive({ email: 'admin@portfolio.com', password: 'password' })

async function login() {
  error.value = ''
  try {
    await auth.login(form)
    router.push('/admin')
  } catch (e) {
    error.value = e.response?.data?.message || 'Login failed'
  }
}
</script>
