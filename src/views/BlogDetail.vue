<template>
  <div>
    <header class="nav"><div class="container nav-inner"><RouterLink class="logo" to="/">Portfolio<span>.</span></RouterLink></div></header>
    <main class="section">
      <div class="container" v-if="post">
        <h1>{{ post.title }}</h1>
        <p>{{ post.excerpt }}</p>
        <article class="card">{{ post.content }}</article>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import http from '../api/http'

const route = useRoute()
const post = ref(null)

onMounted(async () => {
  const { data } = await http.get(`/posts/${route.params.slug}`)
  post.value = data
})
</script>
