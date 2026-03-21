'use client';
import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/ui/ScrollReveal';
import Badge from '@/components/ui/Badge/Badge';
import { products, categories } from '@/lib/productData';
import styles from './page.module.css';

export default function ProductsPage() {
    const [activeCategory, setActiveCategory] = useState('all');
    const [availability, setAvailability] = useState('all');

    const filtered = useMemo(() => {
        let result = products.filter(p => p.isVisible);
        if (activeCategory !== 'all') {
            result = result.filter(p => p.categoryId === activeCategory);
        }
        if (availability === 'available') {
            result = result.filter(p => p.isAvailable);
        } else if (availability === 'unavailable') {
            result = result.filter(p => !p.isAvailable);
        }
        return result;
    }, [activeCategory, availability]);

    return (
        <div className={styles.page}>
            <div className={styles.layout}>
                {/* Sidebar */}
                <aside className={styles.sidebar}>
                    <div className={styles.filterGroup}>
                        <h4 className={styles.filterTitle}>Category</h4>
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                className={`${styles.filterBtn} ${activeCategory === cat.id ? styles.filterActive : ''}`}
                                onClick={() => setActiveCategory(cat.id)}
                            >
                                {activeCategory === cat.id && <span className={styles.activeDot} />}
                                {cat.name}
                            </button>
                        ))}
                    </div>
                    <div className={styles.filterGroup}>
                        <h4 className={styles.filterTitle}>Availability</h4>
                        {[
                            { id: 'all', name: 'All' },
                            { id: 'available', name: 'Available Only' },
                            { id: 'unavailable', name: 'Unavailable' },
                        ].map(opt => (
                            <button
                                key={opt.id}
                                className={`${styles.filterBtn} ${availability === opt.id ? styles.filterActive : ''}`}
                                onClick={() => setAvailability(opt.id)}
                            >
                                {availability === opt.id && <span className={styles.activeDot} />}
                                {opt.name}
                            </button>
                        ))}
                    </div>
                </aside>

                {/* Content */}
                <main className={styles.content}>
                    <div className={styles.contentHeader}>
                        <div>
                            <span className={styles.monoLabel}>BROWSE_INVENTORY</span>
                            <h1 className={styles.pageTitle}>Product Catalog</h1>
                        </div>
                        <p className={styles.count}>Showing {filtered.length} products</p>
                    </div>

                    {/* Mobile filter bar */}
                    <div className={styles.mobileFilters}>
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                className={`${styles.mobileFilterBtn} ${activeCategory === cat.id ? styles.mobileFilterActive : ''}`}
                                onClick={() => setActiveCategory(cat.id)}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>

                    <div className={styles.grid}>
                        {filtered.map((product, i) => (
                            <ScrollReveal key={product.id} delay={i * 0.05}>
                                <Link href={`/products/${product.slug}`} className={styles.productCard}>
                                    <div className={styles.imageWrapper}>
                                        <Image
                                            src={product.imageUrl}
                                            alt={product.name}
                                            width={400}
                                            height={300}
                                            className={styles.productImage}
                                            style={{ objectFit: 'contain' }}
                                        />
                                        <div className={styles.badgePosition}>
                                            <Badge variant={product.isAvailable ? 'available' : 'unavailable'}>
                                                {product.isAvailable ? 'Available' : 'Unavailable'}
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className={styles.productInfo}>
                                        <span className={styles.categoryLabel}>{product.categoryName}</span>
                                        <h3 className={styles.productName}>{product.name}</h3>
                                        <p className={styles.productDesc}>{product.shortDescription}</p>
                                    </div>
                                </Link>
                            </ScrollReveal>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}
