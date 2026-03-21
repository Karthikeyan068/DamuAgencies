'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/ui/ScrollReveal';
import Button from '@/components/ui/Button/Button';
import styles from './page.module.css';

const stats = [
  { value: '30+', label: 'Years Experience' },
  { value: '500+', label: 'Clients Nationwide' },
  { value: '100+', label: 'Product Range' },
  { value: '24/7', label: 'Expert Support' },
];

const verticals = [
  {
    icon: '🌾',
    title: 'Precision Agriculture',
    description: 'Advanced moisture analysis and seed processing technology for modern farming operations',
  },
  {
    icon: '🏭',
    title: 'Industrial Manufacturing',
    description: 'Heavy-duty testing machines and quality control equipment for production facilities',
  },
  {
    icon: '🔬',
    title: 'Scientific Research',
    description: 'Laboratory-grade precision instruments for research institutions and testing laboratories',
  },
];

export default function HomePage() {
  const [currentVertical, setCurrentVertical] = React.useState(0);

  const nextVertical = () => {
    setCurrentVertical((prev) => (prev === verticals.length - 1 ? 0 : prev + 1));
  };

  const prevVertical = () => {
    setCurrentVertical((prev) => (prev === 0 ? verticals.length - 1 : prev - 1));
  };

  return (
    <div className={styles.page}>
      {/* ===== SECTION 1: HERO ===== */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroContent}>
          <span className={styles.monoLabel}>PRECISION ENGINEERING</span>

          <motion.div
            className={styles.logoWrapper}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Damu Agencies"
              className={styles.heroLogoImage}
            />
          </motion.div>

          <motion.h1
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span>QUALITY DEFINED</span>
            <span>INDUSTRIAL POWER</span>
          </motion.h1>

          <motion.p
            className={styles.heroSubtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            The Pinnacle of Industrial Measurement & Precision Since 1993
          </motion.p>

          <motion.div
            className={styles.heroCta}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button href="/products" variant="primary">VIEW INVENTORY</Button>
            <Button href="/contact" variant="secondary">GET TECHNICAL QUOTE</Button>
          </motion.div>
        </div>
      </section>

      {/* ===== SECTION 2: STATS BAR ===== */}
      <section className={`${styles.statsSection} section-divider`}>
        <div className={styles.statsGrid}>
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className={styles.statItem}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ===== SECTION 3: CORE VERTICALS ===== */}
      <section className={`${styles.verticalsSection} section-divider`}>
        <div className="container">
          <ScrollReveal>
            <h2 className={styles.sectionTitle}>Precision Solutions for Every Sector</h2>
          </ScrollReveal>
          
          {/* Mobile/Carousel View for Verticals */}
          <div className={styles.verticalsCarousel}>
            <div className={styles.verticalsGridDesktop}>
              {verticals.map((v, i) => (
                <ScrollReveal key={v.title} delay={i * 0.1}>
                  <div className={styles.verticalCard}>
                    <div className={styles.verticalOverlay} />
                    <span className={styles.verticalIcon}>{v.icon}</span>
                    <h3 className={styles.verticalTitle}>{v.title}</h3>
                    <p className={styles.verticalDesc}>{v.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className={styles.verticalsGridMobile}>
               <div className={styles.verticalCard}>
                  <div className={styles.verticalOverlay} />
                  <span className={styles.verticalIcon}>{verticals[currentVertical].icon}</span>
                  <h3 className={styles.verticalTitle}>{verticals[currentVertical].title}</h3>
                  <p className={styles.verticalDesc}>{verticals[currentVertical].description}</p>
               </div>
               <div className={styles.carouselControls}>
                 <button onClick={prevVertical} className={styles.controlBtn}>&#10094;</button>
                 <div className={styles.dots}>
                   {verticals.map((_, i) => (
                     <button 
                       key={i} 
                       className={`${styles.dot} ${currentVertical === i ? styles.activeDot : ''}`}
                       onClick={() => setCurrentVertical(i)}
                     />
                   ))}
                 </div>
                 <button onClick={nextVertical} className={styles.controlBtn}>&#10095;</button>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 4: TECHNICAL EXCELLENCE ===== */}
      <section className={`${styles.techSection} section-divider`}>
        <div className="container">
          <div className={styles.techGrid}>
            <ScrollReveal>
              <div className={styles.techContent}>
                <span className={styles.monoLabel}>ABOUT_DAMU_AGENCIES</span>
                <h2 className={styles.techTitle}>Engineering Excellence Since 1993</h2>
                <p className={styles.techText}>
                  Founded by Mr. P. Damodaran in Coimbatore, Damu Agencies has been at the forefront of precision
                  industrial measurement for over three decades. We specialize in moisture meters, universal testing
                  machines, hardness testers, weighing scales, and agricultural processing equipment.
                </p>
                <p className={styles.techText}>
                  Our commitment to quality and precision has made us the trusted partner for rice mills, manufacturing
                  plants, quality testing labs, and agricultural operations across India. Every instrument we supply
                  undergoes rigorous testing to meet the highest standards of accuracy and reliability.
                </p>
                <Button href="/about" variant="secondary">OUR ENGINEERING STORY</Button>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className={styles.techPanel}>
                <Image src="/home1.png" alt="Engineering Excellence" fill style={{ objectFit: 'cover' }} />
                <div className={styles.scanlineContainer} style={{ zIndex: 2 }}>
                  <span className={styles.scanLabel}>AUTO_SCAN_ACTIVE</span>
                  <div className={styles.scanlines} />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: PRODUCT GRID PREVIEW (BENTO) ===== */}
      <section className={`${styles.bentoSection} section-divider`}>
        <div className="container">
          <ScrollReveal>
            <div className={styles.bentoGrid}>
              <div className={styles.bentoTile}>
                <Image src="/home2.png" alt="Moisture Analysis" fill style={{ objectFit: 'cover' }} />
                <div style={{ position: 'relative', zIndex: 2, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', padding: 'var(--space-6)', margin: 'calc(var(--space-6) * -1)', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', borderRadius: 'inherit' }}>
                  <span className={styles.specLabel}>SPEC_001</span>
                  <p className={styles.bentoLabel}>Moisture Analysis</p>
                </div>
              </div>
              <div className={`${styles.bentoTile} ${styles.bentoFeatured}`}>
                <span className={styles.specLabel}>FEATURED_TECH</span>
                <h3 className={styles.bentoFeaturedTitle}>Precision Instruments for Modern Industry</h3>
                <p className={styles.bentoFeaturedDesc}>Trusted measurement technology since 1993</p>
              </div>
              <div className={styles.bentoTile}>
                <Image src="/home3.png" alt="Quality Testing" fill style={{ objectFit: 'cover' }} />
                <div style={{ position: 'relative', zIndex: 2, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', padding: 'var(--space-6)', margin: 'calc(var(--space-6) * -1)', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', borderRadius: 'inherit' }}>
                  <span className={styles.specLabel}>SPEC_002</span>
                  <p className={styles.bentoLabel}>Quality Testing</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className={styles.bentoAction}>
              <Button href="/products" variant="secondary">ALL PRODUCTS →</Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== SECTION 6: FINAL CTA ===== */}
      <section className={styles.ctaSection}>
        <div className="container">
          <ScrollReveal>
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>Scale Your Operations.</h2>
              <p className={styles.ctaSubtitle}>
                Connect with our technical team for custom industrial solutions
              </p>
              <div className={styles.ctaButtons}>
                <Button href="/contact" variant="onRed">CONTACT TECHNICAL DESK</Button>
                <Button href="/profile" variant="outlineOnRed">USER PORTAL</Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
