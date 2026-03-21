'use client';
import ScrollReveal from '@/components/ui/ScrollReveal';
import Button from '@/components/ui/Button/Button';
import styles from './page.module.css';

const values = [
    { icon: '✅', title: 'Quality', desc: 'Uncompromising standards in every product' },
    { icon: '🤝', title: 'Trust', desc: 'Building lasting relationships since 1993' },
    { icon: '💡', title: 'Innovation', desc: 'Embracing modern technology for better solutions' },
    { icon: '⚡', title: 'Efficiency', desc: 'Streamlined processes for faster delivery' },
];

export default function AboutPage() {
    return (
        <div className={styles.page}>
            <div className="container">
                {/* Hero */}
                <ScrollReveal>
                    <div className={styles.hero}>
                        <span className={styles.monoLabel}>ABOUT_US</span>
                        <h1 className={styles.title}>Our Legacy of Precision</h1>
                    </div>
                </ScrollReveal>

                {/* Story */}
                <ScrollReveal>
                    <div className={styles.story}>
                        <p>
                            Founded in 1993 by Mr. P. Damodaran in the industrial hub of Coimbatore, Tamil Nadu, Damu Agencies began as a small
                            enterprise with a big vision: to bring the most reliable and precise measurement solutions to industries across India.
                        </p>
                        <p>
                            Over three decades, we have grown into one of the most trusted names in industrial and agricultural equipment supply.
                            From precision moisture meters for rice mills to universal testing machines for manufacturing plants, our product range
                            spans the full spectrum of industrial measurement needs.
                        </p>
                        <p>
                            What sets us apart is our unwavering commitment to quality. Every instrument we supply undergoes rigorous testing and
                            calibration to ensure it meets the highest standards of accuracy. Our team of experienced engineers provides ongoing
                            technical support, training, and after-sales service to ensure our customers get the most out of their investment.
                        </p>
                        <p>
                            Today, Damu Agencies serves over 500 clients across India — from small-scale farmers and local rice mills to large
                            manufacturing conglomerates and government research institutions. Our legacy is built on precision, trust, and a deep
                            understanding of the industries we serve.
                        </p>
                    </div>
                </ScrollReveal>

                {/* Logo Badge */}
                <ScrollReveal>
                    <div className={styles.badgeSection}>
                        <div className={styles.logoBadge}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/logo.png" alt="Damu Agencies" className={styles.logoBadgeImage} />
                            <span className={styles.badgeText}>30+ Years of Excellence</span>
                        </div>
                    </div>
                </ScrollReveal>

                {/* Mission & Vision */}
                <div className={styles.mvGrid}>
                    <ScrollReveal>
                        <div className={styles.mvCard}>
                            <span className={styles.monoLabel}>MISSION</span>
                            <h3 className={styles.mvTitle}>Our Mission</h3>
                            <p className={styles.mvText}>
                                To provide the most reliable and precise measurement solutions to industries across India,
                                enabling our customers to achieve the highest standards of quality and efficiency.
                            </p>
                        </div>
                    </ScrollReveal>
                    <ScrollReveal delay={0.1}>
                        <div className={styles.mvCard}>
                            <span className={styles.monoLabel}>VISION</span>
                            <h3 className={styles.mvTitle}>Our Vision</h3>
                            <p className={styles.mvText}>
                                To become India&apos;s most trusted name in precision measurement and industrial equipment,
                                setting the benchmark for quality, innovation, and customer service.
                            </p>
                        </div>
                    </ScrollReveal>
                </div>

                {/* Core Values */}
                <ScrollReveal>
                    <h2 className={styles.sectionTitle}>Core Values</h2>
                </ScrollReveal>
                <div className={styles.valuesGrid}>
                    {values.map((v, i) => (
                        <ScrollReveal key={v.title} delay={i * 0.1}>
                            <div className={styles.valueCard}>
                                <span className={styles.valueIcon}>{v.icon}</span>
                                <h4 className={styles.valueTitle}>{v.title}</h4>
                                <p className={styles.valueDesc}>{v.desc}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </div>
    );
}
