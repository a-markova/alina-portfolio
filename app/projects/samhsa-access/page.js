'use client'
import Link from 'next/link'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './project.module.css'
import Signature from '../../components/Signature'

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}>
      {children}
    </motion.div>
  )
}

export default function SamhsaAccess() {
  return (
    <main>
      <section className={styles.header}>
        <div className={styles.inner}>
          <Link href="/projects" className={styles.back}>← Back to projects</Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className={styles.tags}>
              {['Public health', 'Regression', 'Python', 'statsmodels', 'Tableau'].map(t => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
            <h1 className={styles.heading}>Does having a treatment clinic nearby change overdose risk?</h1>
            <p className={styles.subheading}>
              We merged CDC county overdose data with the locations of SAMHSA-certified opioid treatment programs to see how income, unemployment, and treatment access line up with overdose rates across U.S. counties.
            </p>
            <div className={styles.meta}>
              <span><strong>Type</strong> MSBA team project · Public health analytics</span>
              <span><strong>Dataset</strong> 3,081 U.S. counties · 2023</span>
              <span><strong>Models</strong> OLS · Negative binomial</span>
              <a href="https://github.com/a-markova/Opioid_SAMSHA" target="_blank" rel="noopener" className={styles.ghLink}>View on GitHub ↗</a>
            </div>
          </motion.div>
        </div>
      </section>

      <svg viewBox="0 0 900 50" preserveAspectRatio="none" style={{ display:'block', width:'100%', height:'50px', background:'var(--blush)', marginTop:'-1px' }} aria-hidden="true">
        <path d="M0 50 C150 0 300 0 450 50 C600 100 750 0 900 50 L900 0 L0 0Z" fill="var(--white)" />
      </svg>

      <section className={styles.blushBand}>
        <div className={styles.inner}>
          <FadeIn><p className={styles.eyebrow}>Results at a glance</p></FadeIn>
          <div className={styles.resultsGrid}>
            {[
              { task: 'Lower-income counties', num: '37%', desc: 'higher overdose rate in counties below the national median income' },
              { task: 'Unemployment', num: '+8%', desc: 'higher overdose rate for each 1-point rise in the unemployment rate' },
              { task: 'Income', num: '~12%', desc: 'lower overdose rate for every $10,000 of median household income' },
            ].map((r, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className={styles.resultCard}>
                  <div className={styles.resultTask}>{r.task}</div>
                  <div className={styles.resultNum}>{r.num}</div>
                  <div className={styles.resultDesc}>{r.desc}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <svg viewBox="0 0 900 50" preserveAspectRatio="none" style={{ display:'block', width:'100%', height:'50px', background:'var(--white)', marginTop:'-1px' }} aria-hidden="true">
        <path d="M0 0 C150 50 300 50 450 0 C600 -50 750 50 900 0 L900 50 L0 50Z" fill="var(--blush)" />
      </svg>

      <section className={styles.whiteBand}>
        <div className={styles.inner}>
          <FadeIn><p className={styles.eyebrow}>The question</p></FadeIn>
          <FadeIn delay={0.1}>
            <p className={styles.prose}>
              Overdose deaths aren't spread evenly. Some counties carry a much heavier burden than others, and treatment isn't spread evenly either. We wanted to know whether <strong>access to treatment softens the link between low income and overdose risk</strong>. In other words, do lower-income counties with a SAMHSA-certified opioid treatment program fare better than ones without?
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className={styles.prose}>
              We joined county-level overdose deaths and opioid dispensing rates from the CDC with median household income, unemployment, and population, then mapped every SAMHSA-certified treatment program to its county. That gave us one row per county for 3,081 counties.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className={styles.insightBox}>
              <div className={styles.insightLabel}>Why a count model</div>
              Overdose counts are heavily skewed: the average county had 31 deaths in 2023, the median had 7, and the largest had over 2,200. The variance was hundreds of times the mean, so we moved from linear regression to a negative binomial model with a population offset, which treats the outcome as a rate and handles the skew.
            </div>
          </FadeIn>
        </div>
      </section>

      <svg viewBox="0 0 900 50" preserveAspectRatio="none" style={{ display:'block', width:'100%', height:'50px', background:'var(--blush)', marginTop:'-1px' }} aria-hidden="true">
        <path d="M0 50 C150 0 300 0 450 50 C600 100 750 0 900 50 L900 0 L0 0Z" fill="var(--white)" />
      </svg>

      <section className={styles.blushBand}>
        <div className={styles.inner}>
          <FadeIn><p className={styles.eyebrow}>What we found</p></FadeIn>
          <div className={styles.takeawayGrid}>
            {[
              { title: 'Income matters most', body: 'Counties below the national median income ($62,784) had about 37% higher overdose rates, holding unemployment and opioid dispensing constant.' },
              { title: 'Clinics follow need', body: 'Counties with more treatment programs per capita had slightly higher overdose rates. That doesn\'t mean clinics cause harm. Programs are opened where the need is greatest.' },
              { title: 'Access alone isn\'t enough', body: 'Among lower-income counties, having a treatment program wasn\'t linked to a statistically significant drop in overdose rates. Simply being in the county doesn\'t close the gap.' },
            ].map((t, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className={styles.takeaway}>
                  <div className={styles.takeawayTitle}>{t.title}</div>
                  <div className={styles.takeawayBody}>{t.body}</div>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3}>
            <p className={styles.prose}>
              We also built Tableau dashboards to show where it all comes together: a county heat map of overdose burden with treatment programs overlaid, and a view of overdose rates across the income distribution that highlights low-income, high-burden counties with little clinic coverage.
            </p>
          </FadeIn>
        </div>
      </section>

      <svg viewBox="0 0 900 50" preserveAspectRatio="none" style={{ display:'block', width:'100%', height:'50px', background:'var(--white)', marginTop:'-1px' }} aria-hidden="true">
        <path d="M0 0 C150 50 300 50 450 0 C600 -50 750 50 900 0 L900 50 L0 50Z" fill="var(--blush)" />
      </svg>

      <section className={styles.whiteBand}>
        <div className={styles.inner}>
          <FadeIn><p className={styles.eyebrow}>What I'd do differently</p></FadeIn>
          <div className={styles.takeawayGrid}>
            {[
              { title: 'Measure real access', body: 'Whether a county has a program says little about how far people travel or whether there\'s room for new patients. Drive time and program capacity would be better measures.' },
              { title: 'Follow counties over time', body: 'With data from 2020 to 2023, a panel model could compare overdose trends before and after a program opens, which gets closer to cause and effect.' },
              { title: 'Look past treatment', body: 'Prescribing practices, naloxone availability, and how medications are dispensed and tracked all shape overdose risk. Adding them would show where access gaps really sit.' },
            ].map((t, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className={styles.takeaway}>
                  <div className={styles.takeawayTitle}>{t.title}</div>
                  <div className={styles.takeawayBody}>{t.body}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Signature year={2026} />
          <Link href="/projects" className={styles.footerBack}>← All projects</Link>
        </div>
      </footer>
    </main>
  )
}
