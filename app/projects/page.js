'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './projects.module.css'
import Signature from '../components/Signature'

const projects = [
  {
    slug: 'scientist-bi',
    type: 'Business Intelligence · Product',
    title: 'Suppliers had never seen their own data.',
    name: 'Scientist.com In-House BI Tool',
    desc: 'Took Scientist.com\'s first in-house BI tool from stakeholder interviews and requirements to launch. It\'s now the main reporting source for internal teams, biotech and pharma customers, and suppliers.',
    chips: ['Product', 'Requirements', 'BI', 'SQL'],
    image: '/images/scientist/cover.svg',
  },
  {
    slug: 'ai-enablement',
    type: 'AI Enablement · Process Improvement',
    title: 'What are we still doing by hand?',
    name: 'AI Enablement at Scientist.com',
    desc: 'A couple of manual processes I\'ve helped automate: an LLM-assisted review that cut my monthly review time by over 70%, and an API that replaced a 2-hour monthly check for the supplier team.',
    chips: ['LLMs', 'APIs', 'Automation', 'Workshops'],
    image: '/images/ai-enablement/cover.svg',
  },
  {
    slug: 'petco',
    type: 'Capstone · Retail Analytics',
    title: 'When a product is out of stock, where does the demand go?',
    name: 'Petco Product Substitution Model',
    desc: 'Led a 4-person team looking at where demand goes when products are out of stock. The answer ended up being basket dominance at the department level: a clear, defensible prioritization with $82M in immediate inventory impact.',
    chips: ['SQL', 'Python', 'Basket Analysis', 'Inventory Planning'],
    image: '/images/petco/cover.svg',
  },
  {
    slug: 'samhsa-access',
    type: 'Public health · Regression',
    title: 'Does having a treatment clinic nearby change overdose risk?',
    name: 'Opioid Overdose & Treatment Access',
    desc: 'Team project merging CDC county overdose data with SAMHSA treatment program locations across 3,081 U.S. counties. Lower-income counties saw about 37% higher overdose rates, and having a clinic alone didn\'t close the gap.',
    chips: ['Python', 'Negative binomial', 'Tableau', 'Public health'],
    image: '/images/samhsa/cover.svg',
  },
  {
    slug: 'variance-agent',
    type: 'AI Agent · Analytics Engineering',
    title: 'Why did revenue miss the projection?',
    name: 'Variance Intelligence Agent',
    desc: 'Agentic pipeline for a live entertainment company that compares revenue projections to actuals and autonomously surfaces explanations using LLMs and web search.',
    chips: ['Python', 'LLM', 'SQL', 'RAG'],
    image: '/images/variance/cover.svg',
  },
  {
    slug: 'rent-the-runway',
    type: 'Machine learning · NLP',
    title: "Can a dress review predict if it'll fit?",
    name: 'Rent the Runway Reviews',
    desc: '190k+ Rent the Runway reviews across three ML tasks — sentiment, event type, and fit prediction.',
    chips: ['Python', 'scikit-learn', 'TF-IDF', 'NLP'],
    image: '/images/renttherunway/cover.jpeg',
  },
  {
    slug: 'uplift-model',
    type: 'Causal inference · Marketing',
    title: 'Stop targeting people who were going to buy anyway.',
    name: 'Ad Targeting Uplift Model',
    desc: 'Uplift modeling on 120k users from a randomized ad experiment to maximize incremental profit.',
    chips: ['XGBoost', 'Polars', 'pyrsm', 'RCT'],
    image: '/images/uplift/cover.jpeg',
  },
]

function ProjectCard({ p, i }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: i * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Link href={`/projects/${p.slug}`} className={styles.card}>
        <div className={styles.cardImage}>
          <Image
            src={p.image}
            alt={p.name}
            width={600}
            height={300}
            className={styles.coverImg}
          />
        </div>
        <div className={styles.cardBody}>
          <div className={styles.type}>{p.type}</div>
          <div className={styles.title}>{p.title}</div>
          <div className={styles.name}>{p.name}</div>
          <div className={styles.desc}>{p.desc}</div>
          <div className={styles.chips}>
            {p.chips.map(c => <span key={c} className={styles.chip}>{c}</span>)}
          </div>
          <span className={styles.link}>View project →</span>
        </div>
      </Link>
    </motion.div>
  )
}

export default function ProjectsPage() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <main>
      <section className={styles.header}>
        <div className={styles.inner}>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className={styles.eyebrow}>Work</p>
            <h1 className={styles.heading}>Projects</h1>
            <p className={styles.subheading}>
              Case studies from my work at Scientist.com and my MSBA at UC San Diego.
            </p>
          </motion.div>
        </div>
      </section>

      <svg viewBox="0 0 900 50" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '50px', background: 'var(--blush)', marginTop: '-1px' }} aria-hidden="true">
        <path d="M0 50 C150 0 300 0 450 50 C600 100 750 0 900 50 L900 0 L0 0Z" fill="var(--white)" />
      </svg>

      <section className={styles.blushBand}>
        <div className={styles.inner}>
          <div className={styles.grid}>
            {projects.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}
          </div>
          <p className={styles.logLink}>
            Looking for the smaller pieces? <Link href="/archive">See the full project log →</Link>
          </p>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Signature year={2026} />
          <div className={styles.footerLinks}>
            <a href="https://linkedin.com/in/alinamarkova" target="_blank" rel="noopener">LinkedIn</a>
            <a href="https://github.com/a-markova" target="_blank" rel="noopener">GitHub</a>
            <a href="mailto:alina@markov.com">Email</a>
          </div>
        </div>
      </footer>
    </main>
  )
}