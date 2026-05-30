<template>
  <div>
    <header class="nav">
        <div class="container nav-inner">
          
          <!-- Portfolio Logo -->
          <a class="logo" href="#" @click.prevent="showAdmin = !showAdmin">
            Portfolio<span>.</span>
          </a>

          <nav class="nav-links">
            <a href="#Qualifications">Qualifications</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>

            <!-- Hidden Admin Link -->
            <RouterLink
              v-if="showAdmin"
              to="/admin/login"
              class="admin-link"
            >
              Admin
            </RouterLink>
          </nav>

        </div>
    </header>

    <main v-if="data">
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <div class="badge">{{ data.profile?.badge }}</div>
            <h1>{{ data.profile?.hero_title }}</h1>
            <p>{{ data.profile?.about }}</p>
            <div class="actions">
              <a href="#projects" class="btn">View Projects</a>
              <a href="#contact" class="btn secondary">Contact Me</a>
            </div>
            <div class="stats">
              <div class="stat"><strong>{{ data.profile?.years_experience }}+</strong><span>Years</span></div>
              <div class="stat"><strong>{{ data.profile?.projects_completed }}+</strong><span>Projects</span></div>
              <div class="stat"><strong>{{ data.profile?.clients_served }}+</strong><span>Clients</span></div>
            </div>
          </div>

          <div class="hero-card">
            <div>
              <p class="badge">{{ data.profile?.profession }}</p>
              <h2>{{ data.profile?.name }}</h2>
              <p>{{ data.profile?.location }}</p>
            </div>
            <div>
              <p>Email: {{ data.profile?.email }}</p>
              <p>Phone: {{ data.profile?.phone }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" class="section">
        <div class="container">
          <h2>Qualifications</h2>
          <p>Professional services for Web-Tech and Makeup.</p>
          <div class="grid-3">
            <div class="card" v-for="service in data.services" :key="service.id">
              <h3>{{ service.title }}</h3>
              <p>{{ service.summary }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" class="section">
        <div class="container">
          <h2>Projects</h2>
          <div class="grid-3">
            <RouterLink class="card" v-for="project in data.projects" :key="project.id" :to="`/projects/${project.slug}`">
              <p class="badge">{{ project.category }}</p>
              <h3>{{ project.title }}</h3>
              <p>{{ project.summary }}</p>
              <span class="tag" v-for="tech in project.technologies || []" :key="tech">{{ tech }}</span>
            </RouterLink>
          </div>
        </div>
      </section>

      <section id="skills" class="section">
        <div class="container">
          <h2>Skills</h2>
          <div class="grid-2">
            <div class="card" v-for="skill in data.skills" :key="skill.id">
              <div style="display:flex;justify-content:space-between;">
                <strong>{{ skill.name }}</strong>
                <span>{{ skill.level }}%</span>
              </div>
              <p>{{ skill.category }}</p>
              <div class="skill-bar"><div class="skill-fill" :style="{ width: skill.level + '%' }"></div></div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container grid-2">
          <div>
            <h2>Experience</h2>
            <div class="card" v-for="item in data.experiences" :key="item.id">
              <h3>{{ item.role }}</h3>
              <p>{{ item.company }} — {{ item.location }}</p>
              <ul>
                <li v-for="a in item.achievements || []" :key="a">{{ a }}</li>
              </ul>
            </div>
          </div>
          <div>
            <h2>Services</h2>
            <div class="card" v-for="item in data.testimonials" :key="item.id">
              <p>“{{ item.quote }}”</p>
              <strong>{{ item.name }}</strong>
              <p>{{ item.role }} {{ item.company }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" class="section">
        <div class="container grid-2">
          <div>
            <h2>Let’s work together</h2>
            <p>Send a message and I will get back to you.</p>
          </div>
          <form class="card form-grid" @submit.prevent="sendMessage">
            <input class="input" v-model="form.name" placeholder="Your name" required>
            <input class="input" v-model="form.email" placeholder="Email address" required>
            <input class="input" v-model="form.phone" placeholder="Phone number">
            <input class="input" v-model="form.subject" placeholder="Subject" required>
            <textarea class="input" v-model="form.message" rows="6" placeholder="Message" required></textarea>
            <button class="btn">Send Message</button>
            <p v-if="notice" class="success">{{ notice }}</p>
          </form>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container">© {{ new Date().getFullYear() }} Rahima-rajab. All rights reserved.</div>
    </footer>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import http from '../api/http'

const data = ref(null)
const notice = ref('')
const form = reactive({ name: '',
 email: '', phone: '', 
 subject: '', message: '' 
})

const showAdmin = ref(false)

onMounted(async () => {
  const res = await http.get('/portfolio')
  data.value = res.data
})

async function sendMessage() {
  await http.post('/contact', form)
  notice.value = 'Message sent successfully.'
  Object.assign(form, { name: '', email: '', phone: '', subject: '', message: '' })
}
</script>
