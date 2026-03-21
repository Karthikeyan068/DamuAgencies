'use client';
import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { products } from '@/lib/productData';
import styles from './page.module.css';

export default function GalleryPage() {
    const visibleProducts = products.filter(p => p.isVisible);

    return (
        <div className={styles.page}>
            <div className="container">
                <ScrollReveal>
                    <div className={styles.header}>
                        <span className={styles.monoLabel}>VISUAL_CATALOG</span>
                        <h1 className={styles.title}>Product Gallery</h1>
                        <p className={styles.subtitle}>Browse our precision industrial equipment collection</p>
                    </div>
                </ScrollReveal>

                <div className={styles.grid}>
                    {visibleProducts.map((product, i) => (
                        <ScrollReveal key={product.id} delay={i * 0.05}>
                            <Link href={`/products/${product.slug}`} className={styles.galleryItem}>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={product.imageUrl}
                                        alt={product.name}
                                        width={400}
                                        height={400}
                                        className={styles.image}
                                        style={{ objectFit: 'contain' }}
                                    />
                                    <div className={styles.overlay}>
                                        <span className={styles.viewLabel}>VIEW DETAILS</span>
                                    </div>
                                </div>
                                <div className={styles.info}>
                                    <span className={styles.categoryTag}>{product.categoryName}</span>
                                    <h3 className={styles.itemName}>{product.name}</h3>
                                </div>
                            </Link>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </div>
    );
}
