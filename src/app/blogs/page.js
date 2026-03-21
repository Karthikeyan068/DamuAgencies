'use client';
import ScrollReveal from '@/components/ui/ScrollReveal';
import styles from './page.module.css';

import { blogs } from '@/lib/blogs';

export default function BlogsPage() {
    return (
        <div className={styles.page}>
            <div className="container">
                <ScrollReveal>
                    <div className={styles.header}>
                        <span className={styles.monoLabel}>KNOWLEDGE_BASE</span>
                        <h1 className={styles.title}>Industry Insights</h1>
                        <p className={styles.subtitle}>Technical articles, guides, and industry updates</p>
                    </div>
                </ScrollReveal>

                <div className={styles.grid}>
                    {blogs.map((blog, i) => (
                        <ScrollReveal key={blog.id} delay={i * 0.1}>
                            <a href={blog.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                                <article className={styles.card}>
                                    <div className={styles.cardMeta}>
                                        <span className={styles.tag}>{blog.tag}</span>
                                        <span className={styles.date}>{blog.date}</span>
                                    </div>
                                    <h2 className={styles.cardTitle}>{blog.title}</h2>
                                    <p className={styles.cardExcerpt}>{blog.excerpt}</p>
                                    <span className={styles.readMore}>Read Article ↗</span>
                                </article>
                            </a>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </div>
    );
}

