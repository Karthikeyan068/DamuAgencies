'use client';
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { getInquiries, updateInquiryStatus } from '@/lib/supabase/inquiries';
import styles from './page.module.css';

const statusFilters = ['all', 'new', 'contacted', 'resolved', 'archived'];
const statusColors = {
    new: '#ef4444',
    contacted: '#f59e0b',
    resolved: '#22c55e',
    archived: '#6b7280',
};

export default function AdminInquiries() {
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const supabase = createClient();

    async function loadInquiries(status) {
        setLoading(true);
        const { data } = await getInquiries(supabase, status);
        setInquiries(data);
        setLoading(false);
    }

    useEffect(() => { loadInquiries(filter); }, [filter]);

    async function handleStatusChange(id, newStatus) {
        const { error } = await updateInquiryStatus(supabase, id, newStatus);
        if (!error) {
            loadInquiries(filter);
        }
    }

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Inquiries</h1>
                    <span className={styles.monoLabel}>CUSTOMER_REQUESTS</span>
                </div>
                <div className={styles.filters}>
                    {statusFilters.map(s => (
                        <button
                            key={s}
                            className={`${styles.filterBtn} ${filter === s ? styles.filterActive : ''}`}
                            onClick={() => setFilter(s)}
                        >
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <p style={{ color: 'var(--color-text-muted)' }}>Loading inquiries...</p>
            ) : inquiries.length === 0 ? (
                <div className={styles.empty}>
                    <p>No inquiries found</p>
                </div>
            ) : (
                <div className={styles.inquiryList}>
                    {inquiries.map(inq => (
                        <div key={inq.id} className={styles.inquiryCard}>
                            <div className={styles.inquiryHeader}>
                                <div>
                                    <h3 className={styles.inquiryName}>{inq.name}</h3>
                                    <p className={styles.inquiryEmail}>{inq.email}{inq.phone && ` • ${inq.phone}`}</p>
                                </div>
                                <span
                                    className={styles.statusBadge}
                                    style={{ borderColor: statusColors[inq.status], color: statusColors[inq.status] }}
                                >
                                    {inq.status}
                                </span>
                            </div>

                            {inq.products && (
                                <p className={styles.inquiryProduct}>
                                    Product: <strong>{inq.products.name}</strong>
                                </p>
                            )}

                            {inq.message && (
                                <p className={styles.inquiryMessage}>{inq.message}</p>
                            )}

                            <div className={styles.inquiryFooter}>
                                <span className={styles.inquiryDate}>
                                    {new Date(inq.created_at).toLocaleDateString()} at {new Date(inq.created_at).toLocaleTimeString()}
                                </span>
                                <div className={styles.statusActions}>
                                    {['new', 'contacted', 'resolved', 'archived'].map(s => (
                                        s !== inq.status && (
                                            <button
                                                key={s}
                                                className={styles.statusAction}
                                                style={{ color: statusColors[s] }}
                                                onClick={() => handleStatusChange(inq.id, s)}
                                            >
                                                → {s}
                                            </button>
                                        )
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
