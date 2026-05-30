<template>
  <div class="admin-shell">
    <aside class="sidebar">
      <h2>Admin</h2>
      <RouterLink to="/admin">Dashboard</RouterLink>
      <RouterLink v-for="r in resources" :key="r.path" :to="`/admin/${r.path}`">{{ r.label }}</RouterLink>
      <button class="btn secondary" style="width:100%;margin-top:20px;" @click="logout">Logout</button>
    </aside>
    <main class="admin-main">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const resources = [
  { path: 'profiles', label: 'Profile' },
  { path: 'skills', label: 'Skills' },
  { path: 'services', label: 'Qualifications' },
  { path: 'projects', label: 'Projects' },
  { path: 'experiences', label: 'Experience' },
  { path: 'education', label: 'Education' },
  { path: 'testimonials', label: 'Services' },
  { path: 'blog-posts', label: 'Blog Posts' },
  { path: 'contact-messages', label: 'Messages' }
]

async function logout() {
  await auth.logout()
  router.push('/admin/login')
}
</script>
