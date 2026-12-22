<script setup>
import { ArrowDownRight, Download, Mail, MapPin } from '@lucide/vue'

defineProps({
  profile: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['explore-projects'])
</script>

<template>
  <section id="summary" class="section summary-section" aria-labelledby="summary-heading">
    <div class="summary-grid">
      <!-- Subject Portrait Column -->
      <figure class="portrait-column">
        <div class="portrait-frame">
          <img
            :src="profile.portrait"
            :alt="profile.portraitAlt"
            class="portrait-image"
            width="420"
            height="560"
            loading="eager"
          />
        </div>
        <figcaption class="portrait-caption">
          {{ profile.portraitCaption }}
        </figcaption>
      </figure>

      <!-- Summary Content Column -->
      <div class="summary-content">
        <p class="summary-eyebrow">{{ profile.eyebrow }}</p>

        <h1 id="summary-heading" class="hero-name">{{ profile.name }}</h1>

        <p class="hero-tagline">{{ profile.tagline }}</p>

        <p class="hero-location">
          <MapPin :size="14" :stroke-width="1.8" aria-hidden="true" />
          <span>{{ profile.location }}</span>
        </p>

        <div class="summary-paragraphs">
          <p v-for="(paragraph, idx) in profile.summary" :key="idx">
            {{ paragraph }}
          </p>
        </div>

        <!-- Clean Typographic Metrics Strip -->
        <dl class="metrics-strip">
          <div v-for="metric in profile.metrics" :key="metric.label" class="metric-item">
            <dt class="metric-label">{{ metric.label }}</dt>
            <dd class="metric-value">{{ metric.value }}</dd>
          </div>
        </dl>

        <!-- Primary Actions & Socials -->
        <div class="summary-actions">
          <button
            id="btn-explore-projects"
            type="button"
            class="btn btn-primary"
            @click="emit('explore-projects')"
          >
            <span>Selected Work</span>
            <ArrowDownRight :size="16" :stroke-width="2" />
          </button>

          <a
            id="btn-download-cv"
            :href="profile.resumeUrl"
            download
            class="btn btn-secondary"
          >
            <Download :size="15" :stroke-width="1.9" />
            <span>Resume</span>
          </a>

          <div class="social-row" aria-label="Social links">
            <a
              v-for="social in profile.socials"
              :key="social.id"
              :id="`social-link-${social.id}`"
              :href="social.href"
              :target="social.id === 'email' ? undefined : '_blank'"
              :rel="social.id === 'email' ? undefined : 'noopener noreferrer'"
              :aria-label="social.label"
              class="social-icon-btn"
              :title="social.label"
            >
              <svg
                v-if="social.id === 'github'"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              <svg
                v-else-if="social.id === 'linkedin'"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <Mail v-else :size="17" :stroke-width="1.75" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.summary-section {
  min-height: min(92vh, 840px);
  display: flex;
  align-items: center;
  padding-top: clamp(3.5rem, 6vw, 5.5rem);
}

.summary-grid {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(260px, 340px) minmax(0, 1fr);
  gap: clamp(2.5rem, 6vw, 5rem);
  align-items: center;
}

/* Portrait Column — natural photo, crisp hairline border, caption outside */
.portrait-column {
  margin: 0;
}

.portrait-frame {
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  aspect-ratio: 3 / 4;
}

.portrait-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  filter: contrast(1.02) saturate(0.92);
}

.portrait-caption {
  margin-top: 0.75rem;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  line-height: 1.45;
  color: var(--text-muted);
}

/* Summary Content Column */
.summary-eyebrow {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.75rem;
}

.hero-name {
  font-family: var(--font-display);
  font-size: clamp(2.85rem, 5.8vw, 4.4rem);
  font-weight: 400;
  line-height: 1.02;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  text-wrap: balance;
}

.hero-tagline {
  margin-top: 1.05rem;
  font-size: clamp(1.05rem, 1.5vw, 1.2rem);
  font-weight: 400;
  line-height: 1.5;
  color: var(--text-primary);
  max-width: 50ch;
}

.hero-location {
  margin-top: 0.85rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-muted);
}

.summary-paragraphs {
  margin-top: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.68;
  max-width: 58ch;
}

.metrics-strip {
  margin-top: 1.85rem;
  padding: 1.2rem 0;
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.metric-item {
  display: flex;
  flex-direction: column-reverse;
  gap: 0.25rem;
}

.metric-value {
  font-family: var(--font-display);
  font-size: clamp(1.55rem, 2.4vw, 2rem);
  font-weight: 400;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}

.metric-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.summary-actions {
  margin-top: 1.85rem;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.social-row {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  margin-left: 0.35rem;
}

.social-icon-btn {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  transition:
    color 0.18s ease,
    background-color 0.18s ease,
    transform 0.12s var(--ease-out);
}

.social-icon-btn:active {
  transform: scale(0.94);
}

.social-icon-btn:hover {
  color: var(--text-primary);
  background-color: var(--bg-elevated);
}

@media (max-width: 900px) {
  .summary-section {
    min-height: auto;
  }

  .summary-grid {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }

  .portrait-frame {
    max-width: 320px;
    aspect-ratio: 4 / 5;
  }
}

@media (max-width: 520px) {
  .metrics-strip {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.75rem;
  }

  .social-row {
    margin-left: 0;
  }
}
</style>
