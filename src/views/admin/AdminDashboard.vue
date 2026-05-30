<template>
  <div>
    <h1>Dashboard</h1>
    <p>Manage your professional portfolio content from one place.</p>
    <div class="grid-3">
      <div class="card" v-for="item in cards" :key="item.title">
        <h3>{{ item.title }}</h3>
        <p>{{ item.text }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
const cards = [
  { title: 'Content Control', text: 'Update profile, skills, projects, services and blog posts.' },
  { title: 'Messages', text: 'Read contact form messages from potential clients.' },
  { title: 'Public API', text: 'Frontend loads all public portfolio data from Laravel.' }
]
</script>
