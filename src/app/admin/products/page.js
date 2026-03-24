'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { getAllProducts, deleteProduct } from '@/lib/supabase/products';
import styles from './page.module.css';

export default function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    async function loadProducts() {
        setLoading(true);
        const data = await getAllProducts(supabase);
        setProducts(data);
        setLoading(false);
    }

    useEffect(() => { loadProducts(); }, []);

    async function handleDelete(id, name) {
        if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
        const { error } = await deleteProduct(supabase, id);
        if (error) {
            alert('Error deleting: ' + error.message);
        } else {
            loadProducts();
        }
    }

    if (loading) {
        return (
            <div className={styles.page}>
                <p style={{ textAlign: 'center', padding: '40px', color: 'var(--color-text-muted)' }}>Loading products...</p>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Products</h1>
                    <span className={styles.monoLabel}>MANAGE_INVENTORY</span>
                </div>
                <Link href="/admin/products/new" className={styles.addBtn}>
                    + Add Product
                </Link>
            </div>

            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Available</th>
                            <th>Visible</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            <tr key={p.id}>
                                <td>
                                    <div className={styles.productCell}>
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={p.image_url || p.imageUrl || '/images/placeholder.png'}
                                            alt={p.name}
                                            className={styles.productThumb}
                                        />
                                        <div>
                                            <span className={styles.productName}>{p.name}</span>
                                            <span className={styles.productSlug}>{p.slug}</span>
                                        </div>
                                    </div>
                                </td>
                                <td>{p.categories?.name || p.category_id || p.categoryName}</td>
                                <td>
                                    <span className={`${styles.badge} ${p.is_available ?? p.isAvailable ? styles.badgeGreen : styles.badgeRed}`}>
                                        {(p.is_available ?? p.isAvailable) ? 'Yes' : 'No'}
                                    </span>
                                </td>
                                <td>
                                    <span className={`${styles.badge} ${p.is_visible ?? p.isVisible ? styles.badgeGreen : styles.badgeRed}`}>
                                        {(p.is_visible ?? p.isVisible) ? 'Yes' : 'No'}
                                    </span>
                                </td>
                                <td>
                                    <div className={styles.actionBtns}>
                                        <Link href={`/admin/products/edit/${p.id || p.slug}`} className={styles.editActionBtn}>
                                            Edit
                                        </Link>
                                        <button
                                            className={styles.deleteActionBtn}
                                            onClick={() => handleDelete(p.id, p.name)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
