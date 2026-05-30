<template>
  <div>
    <header class="nav"><div class="container nav-inner"><RouterLink class="logo" to="/">Portfolio<span>.</span></RouterLink></div></header>
    <main class="section">
      <div class="container" v-if="project">
        <p class="badge">{{ project.category }}</p>
        <h1>{{ project.title }}</h1>
        <p>{{ project.description }}</p>
        <span class="tag" v-for="tech in project.technologies || []" :key="tech">{{ tech }}</span>
        <div class="actions" style="margin-top:24px;">
          <a v-if="project.demo_url" class="btn" :href="project.demo_url" target="_blank">Live Demo</a>
          <a v-if="project.source_url" class="btn secondary" :href="project.source_url" target="_blank">Source Code</a>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import http from '../api/http'

const route = useRoute()
const project = ref(null)

onMounted(async () => {
  const { data } = await http.get(`/projects/${route.params.slug}`)
  project.value = data
})
</script>
