<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import FloatingSidebar from './components/FloatingSidebar.vue'
import ProjectModal from './components/ProjectModal.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import SummarySection from './components/SummarySection.vue'
import TimelineSection from './components/TimelineSection.vue'
import { education, experiences, profile, projects } from './data/portfolio.js'

const sectionIds = ['summary', 'experience', 'projects', 'education']
const activeSection = ref('summary')
const selectedProjectIndex = ref(null)

const selectedProject = computed(() => {
  if (selectedProjectIndex.value === null) return null
  return projects[selectedProjectIndex.value] ?? null
})

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) {
    activeSection.value = id
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
  }
}

function openProjectModal(project) {
  const idx = projects.findIndex((p) => p.id === project.id)
  selectedProjectIndex.value = idx >= 0 ? idx : 0
}

function closeProjectModal() {
  selectedProjectIndex.value = null
}

function showPrevProject() {
  if (selectedProjectIndex.value === null) return
  selectedProjectIndex.value =
    (selectedProjectIndex.value - 1 + projects.length) % projects.length
}

function showNextProject() {
  if (selectedProjectIndex.value === null) return
  selectedProjectIndex.value = (selectedProjectIndex.value + 1) % projects.length
}

// Scroll-spy using scroll viewport position for reliable active section tracking
function updateActiveSectionOnScroll() {
  const viewportAnchor = window.innerHeight * 0.36
  let current = sectionIds[0]

  for (const id of sectionIds) {
    const el = document.getElementById(id)
    if (!el) continue
    const rect = el.getBoundingClientRect()
    if (rect.top <= viewportAnchor) {
      current = id
    }
  }

  // Ensure bottom section activates when scrolled to the very bottom of the page
  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 48
  ) {
    current = sectionIds[sectionIds.length - 1]
  }

  activeSection.value = current
}

onMounted(() => {
  updateActiveSectionOnScroll()
  window.addEventListener('scroll', updateActiveSectionOnScroll, { passive: true })
  window.addEventListener('resize', updateActiveSectionOnScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateActiveSectionOnScroll)
  window.removeEventListener('resize', updateActiveSectionOnScroll)
})
</script>

<template>
  <div class="portfolio-app">
    <FloatingSidebar
      :active-section="activeSection"
      @navigate="scrollToSection"
    />

    <main class="portfolio-shell">
      <SummarySection
        :profile="profile"
        @explore-projects="scrollToSection('projects')"
      />

      <TimelineSection
        id="experience"
        index="02"
        kicker="EXPERIENCE"
        title="Career Timeline"
        subtitle="Engineering leadership and product roles progressing from current work down to earlier foundations."
        :items="experiences"
      />

      <ProjectsSection
        :projects="projects"
        @select-project="openProjectModal"
      />

      <TimelineSection
        id="education"
        index="04"
        kicker="EDUCATION"
        title="Academic & Certifications"
        subtitle="Formal computer science training and specialized engineering credentials, ordered from newest to earliest."
        :items="education"
      />

      <footer class="site-footer">
        <span class="footer-brand">© {{ new Date().getFullYear() }} {{ profile.name }}</span>
        <span class="footer-meta">Portfolio · Static Vue Build</span>
      </footer>
    </main>

    <ProjectModal
      :project="selectedProject"
      :has-multiple="projects.length > 1"
      @close="closeProjectModal"
      @prev="showPrevProject"
      @next="showNextProject"
    />
  </div>
</template>
