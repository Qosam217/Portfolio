<script setup>
import { ArrowDown } from '@lucide/vue'

defineProps({
  id: {
    type: String,
    required: true
  },
  index: {
    type: String,
    required: true
  },
  kicker: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
  items: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <section :id="id" class="section timeline-section" :aria-labelledby="`${id}-heading`">
    <div class="section-header">
      <div>
        <p class="section-kicker">
          <span class="section-kicker-index">{{ index }}</span>
          <span>{{ kicker }}</span>
        </p>
        <h2 :id="`${id}-heading`" class="section-title">{{ title }}</h2>
        <p class="section-subtitle">{{ subtitle }}</p>
      </div>

      <p class="chronology-hint" aria-label="Ordered from latest to earliest">
        <span>Newest first</span>
        <ArrowDown :size="13" :stroke-width="1.75" aria-hidden="true" />
      </p>
    </div>

    <ol class="timeline-list">
      <li
        v-for="(item, idx) in items"
        :key="item.id"
        class="timeline-item"
        :class="{ 'is-latest': idx === 0 }"
      >
        <div class="timeline-rail" aria-hidden="true">
          <span class="timeline-node"></span>
        </div>

        <article class="timeline-entry">
          <div class="entry-aside">
            <span class="entry-period">{{ item.period }}</span>
            <span class="entry-location">{{ item.location }}</span>
          </div>

          <div class="entry-main">
            <h3 class="entry-role">{{ item.role }}</h3>
            <p class="entry-org">{{ item.organization }}</p>

            <p class="entry-summary">{{ item.summary }}</p>

            <ul v-if="item.highlights?.length" class="entry-highlights">
              <li v-for="(bullet, bIdx) in item.highlights" :key="bIdx">
                {{ bullet }}
              </li>
            </ul>

            <ul v-if="item.tags?.length" class="inline-meta-list entry-tags">
              <li v-for="tag in item.tags" :key="tag">{{ tag }}</li>
            </ul>
          </div>
        </article>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.chronology-hint {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-muted);
}

.timeline-list {
  list-style: none;
  position: relative;
  display: flex;
  flex-direction: column;
}

/* Clean flat hairline downward timeline rail (no gradient) */
.timeline-list::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 12px;
  bottom: 24px;
  width: 1px;
  background-color: var(--border-medium);
}

.timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 12px minmax(0, 1fr);
  gap: clamp(1.25rem, 3vw, 2.5rem);
  align-items: start;
}

.timeline-item + .timeline-item .timeline-entry {
  border-top: 1px solid var(--border-subtle);
}

.timeline-rail {
  position: relative;
  display: flex;
  justify-content: center;
  padding-top: 0.42rem;
  z-index: 1;
}

.timeline-item + .timeline-item .timeline-rail {
  padding-top: 2.35rem;
}

.timeline-node {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: var(--bg-base);
  border: 1.5px solid var(--border-strong);
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.timeline-item.is-latest .timeline-node {
  background-color: var(--accent);
  border-color: var(--accent);
}

.timeline-item:hover .timeline-node {
  border-color: var(--text-primary);
}

.timeline-entry {
  display: grid;
  grid-template-columns: minmax(150px, 190px) minmax(0, 1fr);
  gap: 0.65rem clamp(1.5rem, 4vw, 3rem);
  padding: 0 0 2.15rem;
}

.timeline-item + .timeline-item .timeline-entry {
  padding-top: 2rem;
}

.timeline-item:last-child .timeline-entry {
  padding-bottom: 0;
}

.entry-aside {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding-top: 0.15rem;
}

.entry-period {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

.entry-location {
  font-family: var(--font-mono);
  font-size: 0.73rem;
  color: var(--text-muted);
}

.entry-role {
  font-family: var(--font-display);
  font-size: clamp(1.3rem, 2.1vw, 1.5rem);
  font-weight: 400;
  letter-spacing: -0.015em;
  color: var(--text-primary);
  line-height: 1.25;
  text-wrap: balance;
}

.entry-org {
  margin-top: 0.18rem;
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--accent);
}

.entry-summary {
  margin-top: 0.85rem;
  color: var(--text-secondary);
  font-size: 0.93rem;
  line-height: 1.65;
  max-width: 66ch;
}

.entry-highlights {
  margin-top: 0.85rem;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.entry-highlights li {
  position: relative;
  padding-left: 1.05rem;
  color: var(--text-secondary);
  font-size: 0.89rem;
  line-height: 1.58;
  max-width: 66ch;
}

.entry-highlights li::before {
  content: '–';
  position: absolute;
  left: 0;
  top: 0;
  color: var(--text-muted);
}

.entry-tags {
  margin-top: 1.05rem;
}

@media (max-width: 720px) {
  .timeline-entry {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }

  .entry-aside {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 0.85rem;
  }
}
</style>
