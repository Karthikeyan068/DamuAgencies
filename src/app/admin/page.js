'use client';
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { getInquiries } from '@/lib/supabase/inquiries';
import { getAllProducts } from '@/lib/supabase/products';
import styles from './page.module.css';

const statusColors = {
    new: '#eab308',
    contacted: '#3b82f6',
    completed: '#22c55e',
    resolved: '#22c55e',
    archived: '#6b7280',
};

export default function AdminDashboard() {
    const [stats, setStats] = useState([
        { label: 'Total Products', value: '-', icon: '📦', bg: 'rgba(225,29,72,0.08)' },
        { label: 'Visible Products', value: '-', icon: '👁️', bg: 'rgba(34,197,94,0.08)' },
        { label: 'Total Inquiries', value: '-', icon: '📋', bg: 'rgba(59,130,246,0.08)' },
        { label: 'New Inquiries', value: '-', icon: '🔔', bg: 'rgba(234,179,8,0.08)' },
    ]);
    const [recentInquiries, setRecentInquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        async function loadDashboardData() {
            setLoading(true);
            try {
                const products = await getAllProducts(supabase);
                const totalProducts = products?.length || 0;
                const visibleProducts = products?.filter(p => p.is_visible ?? p.isVisible)?.length || 0;

                const { data: allInquiries } = await getInquiries(supabase, 'all');
                const inquiriesList = allInquiries || [];
                const totalInquiries = inquiriesList.length;
                const newInquiries = inquiriesList.filter(i => i.status === 'new').length;

                setStats([
                    { label: 'Total Products', value: totalProducts.toString(), icon: '📦', bg: 'rgba(225,29,72,0.08)' },
                    { label: 'Visible Products', value: visibleProducts.toString(), icon: '👁️', bg: 'rgba(34,197,94,0.08)' },
                    { label: 'Total Inquiries', value: totalInquiries.toString(), icon: '📋', bg: 'rgba(59,130,246,0.08)' },
                    { label: 'New Inquiries', value: newInquiries.toString(), icon: '🔔', bg: 'rgba(234,179,8,0.08)' },
                ]);

                const recent = inquiriesList.slice(0, 5).map(inq => ({
                    id: inq.id,
                    name: inq.name,
                    product: inq.products?.name || 'General Inquiry',
                    status: inq.status,
                    date: new Date(inq.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                }));
                setRecentInquiries(recent);
            } catch (error) {
                console.error("Failed to load dashboard data:", error);
            } finally {
                setLoading(false);
            }
        }

        loadDashboardData();
    }, []);

    return (
        <div className={styles.page}>
            <h1 className={styles.title}>Dashboard</h1>
            <span className={styles.monoLabel}>SYSTEM_OVERVIEW</span>

            <div className={styles.statsGrid}>
                {stats.map(stat => (
                    <div key={stat.label} className={styles.statCard}>
                        <div className={styles.statIcon} style={{ background: stat.bg }}>{stat.icon}</div>
                        <div>
                            <p className={styles.statValue}>{stat.value}</p>
                            <p className={styles.statLabel}>{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles.tableSection}>
                <h2 className={styles.tableTitle}>Recent Inquiries</h2>
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Product</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentInquiries.length > 0 ? recentInquiries.map((inq, i) => (
                                <tr key={i}>
                                    <td className={styles.customerName}>{inq.name}</td>
                                    <td>{inq.product}</td>
                                    <td>
                                        <span
                                            className={styles.statusBadge}
                                            style={{ color: statusColors[inq.status] || '#6b7280', borderColor: statusColors[inq.status] || '#6b7280', background: `${statusColors[inq.status] || '#6b7280'}15` }}
                                        >
                                            {inq.status}
                                        </span>
                                    </td>
                                    <td className={styles.dateCell}>{inq.date}</td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)' }}>
                                        {loading ? 'Loading...' : 'No recent inquiries found'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
