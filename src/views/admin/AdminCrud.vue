<template>
  <div>
    <h1>{{ title }}</h1>

    <div class="card form-grid" v-if="resource !== 'contact-messages'">
      <h3>{{ editingId ? 'Edit Record' : 'Create Record' }}</h3>
      <div class="grid-2">
        <input class="input" v-for="field in fields" :key="field" v-model="form[field]" :placeholder="field">
      </div>
      <textarea class="input" v-model="form.description" placeholder="description" rows="4"></textarea>
      <textarea class="input" v-model="form.content" placeholder="content" rows="4"></textarea>
      <button class="btn" @click="save">{{ editingId ? 'Update' : 'Create' }}</button>
      <button class="btn secondary" v-if="editingId" @click="reset">Cancel</button>
    </div>

    <br>

    <table class="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Main</th>
          <th>Details</th>
          <th>Created</th>
          <th style="width:180px;">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in rows" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.title || item.name || item.company || item.institution || item.subject }}</td>
          <td>{{ item.summary || item.email || item.role || item.category || item.qualification }}</td>
          <td>{{ item.created_at?.slice(0,10) }}</td>
          <td>
            <div class="actions">
              <button class="btn secondary" v-if="resource !== 'contact-messages'" @click="edit(item)">Edit</button>
              <button class="btn secondary" @click="remove(item.id)">Delete</button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import http from '../../api/http'

const route = useRoute()
const resource = computed(() => route.params.resource)
const title = computed(() => String(resource.value || '').replace('-', ' ').toUpperCase())
const rows = ref([])
const editingId = ref(null)
const form = reactive({})

const fieldMap = {
  profiles: ['name','badge','hero_title','profession','location','email','phone','years_experience','projects_completed','clients_served'],
  skills: ['name','category','level','icon','sort_order'],
  services: ['title','slug','icon','summary','price_from','sort_order'],
  projects: ['title','slug','category','client','summary','demo_url','source_url','status','sort_order'],
  experiences: ['company','role','location','start_date','end_date','summary','sort_order'],
  education: ['institution','qualification','field','start_year','end_year','sort_order'],
  testimonials: ['name','role','company','quote','rating','sort_order'],
  'blog-posts': ['title','slug','excerpt','cover_image','published_at','sort_order']
}

const fields = computed(() => fieldMap[resource.value] || [])

watch(() => route.params.resource, load, { immediate: true })

async function load() {
  reset()
  const { data } = await http.get(`/admin/${resource.value}`)
  rows.value = data.data || data
}

function edit(item) {
  editingId.value = item.id
  Object.keys(form).forEach(k => delete form[k])
  Object.assign(form, item)
}

function reset() {
  editingId.value = null
  Object.keys(form).forEach(k => delete form[k])
}

async function save() {
  const payload = { ...form }

  if (resource.value === 'projects' && typeof payload.technologies === 'string') {
    payload.technologies = payload.technologies.split(',').map(x => x.trim())
  }

  if (editingId.value) {
    await http.put(`/admin/${resource.value}/${editingId.value}`, payload)
  } else {
    await http.post(`/admin/${resource.value}`, payload)
  }

  await load()
}

async function remove(id) {
  if (!confirm('Delete this record?')) return
  await http.delete(`/admin/${resource.value}/${id}`)
  await load()
}
</script>
