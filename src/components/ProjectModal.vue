<script setup>
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X
} from '@lucide/vue'
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps({
  project: {
    type: Object,
    default: null
  },
  hasMultiple: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'prev', 'next'])

const videoRef = ref(null)
const closeBtnRef = ref(null)
const panelRef = ref(null)
let previouslyFocused = null

function getFocusableElements() {
  if (!panelRef.value) return []
  return Array.from(
    panelRef.value.querySelectorAll(
      'a[href], button:not([disabled]), iframe, video[controls], [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null)
}

function stopVideo() {
  if (videoRef.value) {
    videoRef.value.pause()
    videoRef.value.currentTime = 0
  }
}

function handleClose() {
  stopVideo()
  emit('close')
}

function handleKeydown(event) {
  if (!props.project) return
  if (event.key === 'Escape') {
    handleClose()
  } else if (event.key === 'ArrowLeft' && props.hasMultiple) {
    emit('prev')
  } else if (event.key === 'ArrowRight' && props.hasMultiple) {
    emit('next')
  } else if (event.key === 'Tab') {
    const focusable = getFocusableElements()
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }
}

watch(
  () => props.project,
  async (newProject, oldProject) => {
    if (newProject) {
      if (!oldProject) {
        previouslyFocused = document.activeElement
      }
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeydown)
      await nextTick()
      closeBtnRef.value?.focus()
      if (videoRef.value) {
        videoRef.value.load()
        videoRef.value.play().catch(() => {
          // Autoplay may be deferred by browser policy; native controls remain active
        })
      }
    } else {
      stopVideo()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeydown)
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus()
      }
      previouslyFocused = null
    }
  }
)

onBeforeUnmount(() => {
  stopVideo()
  document.body.style.overflow = ''
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="project"
        id="project-modal-overlay"
        class="modal-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`modal-title-${project.id}`"
        @click.self="handleClose"
      >
        <div ref="panelRef" class="modal-panel">
          <!-- Top Bar -->
          <header class="modal-header">
            <div class="modal-header-meta">
              <span class="modal-index">{{ project.index }}</span>
              <span class="modal-dot" aria-hidden="true">·</span>
              <span class="modal-category">{{ project.category }}</span>
              <span class="modal-dot" aria-hidden="true">·</span>
              <span class="modal-year">{{ project.year }}</span>
            </div>

            <button
              ref="closeBtnRef"
              id="modal-close-btn"
              type="button"
              class="modal-close-btn"
              aria-label="Close project preview"
              @click="handleClose"
            >
              <X :size="18" :stroke-width="1.8" />
            </button>
          </header>

          <!-- Scrollable Content -->
          <div class="modal-scroll">
            <!-- Video Preview Stage -->
            <div class="video-stage">
              <template v-if="project.videoType === 'embed'">
                <iframe
                  :key="project.videoUrl"
                  :src="project.videoUrl"
                  :title="`${project.title} video preview`"
                  class="video-player"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen
                ></iframe>
              </template>
              <template v-else>
                <video
                  ref="videoRef"
                  :key="project.videoUrl"
                  class="video-player"
                  :poster="project.image"
                  controls
                  autoplay
                  muted
                  loop
                  playsinline
                  preload="metadata"
                >
                  <source :src="project.videoUrl" type="video/mp4" />
                  Your browser does not support HTML5 video playback.
                </video>
              </template>
            </div>

            <!-- Project Details -->
            <div class="modal-body">
              <div class="modal-title-block">
                <h2 :id="`modal-title-${project.id}`" class="modal-title">
                  {{ project.title }}
                </h2>
                <p class="modal-subtitle">{{ project.subtitle }}</p>
              </div>

              <dl class="modal-specs">
                <div class="spec-cell">
                  <dt>Role</dt>
                  <dd>{{ project.role }}</dd>
                </div>
                <div class="spec-cell">
                  <dt>Category</dt>
                  <dd>{{ project.category }}</dd>
                </div>
                <div class="spec-cell">
                  <dt>Year</dt>
                  <dd>{{ project.year }}</dd>
                </div>
              </dl>

              <div class="modal-section">
                <h3 class="modal-section-heading">Overview</h3>
                <p class="modal-overview">{{ project.overview }}</p>
              </div>

              <div v-if="project.highlights?.length" class="modal-section">
                <h3 class="modal-section-heading">Key Notes</h3>
                <ul class="modal-highlights">
                  <li v-for="(item, idx) in project.highlights" :key="idx">
                    {{ item }}
                  </li>
                </ul>
              </div>

              <div class="modal-section">
                <h3 class="modal-section-heading">Stack</h3>
                <ul class="inline-meta-list">
                  <li v-for="tech in project.techStack" :key="tech">
                    {{ tech }}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Footer Actions & Project Switcher -->
          <footer class="modal-footer">
            <div class="modal-links">
              <a
                v-if="project.liveUrl"
                id="modal-live-link"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary"
              >
                <span>Live Preview</span>
                <ExternalLink :size="14" :stroke-width="1.9" />
              </a>
              <a
                v-if="project.repoUrl"
                id="modal-repo-link"
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-secondary"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span>Source Code</span>
              </a>
            </div>

            <div v-if="hasMultiple" class="modal-switcher">
              <button
                id="modal-prev-project"
                type="button"
                class="switch-btn"
                aria-label="Previous project"
                @click="emit('prev')"
              >
                <ChevronLeft :size="16" :stroke-width="1.8" />
                <span>Prev</span>
              </button>
              <button
                id="modal-next-project"
                type="button"
                class="switch-btn"
                aria-label="Next project"
                @click="emit('next')"
              >
                <span>Next</span>
                <ChevronRight :size="16" :stroke-width="1.8" />
              </button>
            </div>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  background-color: rgba(10, 10, 9, 0.86);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(0.85rem, 2.5vw, 2rem);
}

.modal-panel {
  width: 100%;
  max-width: 860px;
  max-height: min(92vh, 880px);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-medium);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-modal);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.9rem 1.35rem;
  border-bottom: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
}

.modal-header-meta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-variant-numeric: tabular-nums;
}

.modal-index {
  color: var(--accent);
}

.modal-category {
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.modal-dot,
.modal-year {
  color: var(--text-muted);
}

.modal-close-btn {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  transition:
    background-color 0.18s ease,
    color 0.18s ease,
    transform 0.12s var(--ease-out);
}

.modal-close-btn:active {
  transform: scale(0.94);
}

.modal-close-btn:hover {
  background-color: var(--bg-elevated);
  color: var(--text-primary);
}

.modal-scroll {
  overflow-y: auto;
  flex: 1;
}

/* Video Preview Stage */
.video-stage {
  background-color: #0b0b0a;
  border-bottom: 1px solid var(--border-subtle);
}

.video-player {
  width: 100%;
  aspect-ratio: 16 / 9;
  display: block;
  background-color: #0b0b0a;
  object-fit: cover;
}

/* Body Details */
.modal-body {
  padding: clamp(1.35rem, 2.8vw, 2rem);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.modal-title {
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 3vw, 2.2rem);
  font-weight: 400;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  line-height: 1.15;
}

.modal-subtitle {
  margin-top: 0.25rem;
  font-size: 0.96rem;
  color: var(--text-secondary);
}

.modal-specs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  padding: 1rem 0;
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.spec-cell dt {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.spec-cell dd {
  margin-top: 0.25rem;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-primary);
}

.modal-section-heading {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-bottom: 0.55rem;
}

.modal-overview {
  color: var(--text-secondary);
  font-size: 0.94rem;
  line-height: 1.68;
}

.modal-highlights {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.48rem;
}

.modal-highlights li {
  position: relative;
  padding-left: 1.05rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.58;
}

.modal-highlights li::before {
  content: '–';
  position: absolute;
  left: 0;
  top: 0;
  color: var(--text-muted);
}

/* Footer */
.modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.85rem;
  padding: 0.95rem 1.35rem;
  border-top: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
}

.modal-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.modal-switcher {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.switch-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.52rem 0.78rem;
  border-radius: var(--radius-sm);
  background-color: transparent;
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  font-size: 0.8rem;
  font-weight: 500;
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.switch-btn:hover {
  background-color: var(--bg-elevated);
  border-color: var(--border-medium);
  color: var(--text-primary);
}

/* Modal Transitions */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;
}

.modal-fade-enter-active .modal-panel,
.modal-fade-leave-active .modal-panel {
  transition: transform 0.24s var(--ease-out), opacity 0.2s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-from .modal-panel,
.modal-fade-leave-to .modal-panel {
  opacity: 0;
  transform: translateY(10px) scale(0.99);
}

@media (max-width: 640px) {
  .modal-specs {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
}
</style>
