'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import styles from './layout.module.css';

const adminNav = [
    { href: '/admin', label: 'Dashboard', icon: '📊' },
    { href: '/admin/products', label: 'Products', icon: '📦' },
    { href: '/admin/inquiries', label: 'Inquiries', icon: '📋' },
];

export default function AdminLayout({ children }) {
    const pathname = usePathname();
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);
    const [loading, setLoading] = useState(true);
    const [debugMsg, setDebugMsg] = useState('');
    const supabase = createClient();

    useEffect(() => {
        async function checkAdmin() {
            // Step 1: Check if user is logged in
            const { data: { user }, error: authError } = await supabase.auth.getUser();

            if (authError || !user) {
                setDebugMsg('Not logged in. Redirecting to login...');
                setTimeout(() => router.push('/login'), 1500);
                return;
            }

            // Step 2: Try to get profile with role
            const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', user.id)
                .single();

            if (profileError) {
                console.error('Admin check error:', profileError);
                setDebugMsg(`Error checking admin: ${profileError.message}. Make sure you ran the is_admin() SQL fix.`);
                setLoading(false);
                return;
            }

            if (profile?.role === 'admin') {
                setAuthorized(true);
                setLoading(false);
            } else {
                setDebugMsg(`Your role is "${profile?.role || 'user'}". Admin access required. Run: UPDATE public.profiles SET role = 'admin' WHERE id = '${user.id}';`);
                setLoading(false);
            }
        }
        checkAdmin();
    }, []);

    if (loading) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', color: 'var(--color-text-muted)', gap: '16px', padding: '40px' }}>
                <div style={{ width: '32px', height: '32px', border: '3px solid var(--color-border)', borderTopColor: 'var(--color-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                Verifying admin access...
                {debugMsg && <p style={{ color: '#ef4444', fontSize: '14px', textAlign: 'center', maxWidth: '600px', wordBreak: 'break-word' }}>{debugMsg}</p>}
            </div>
        );
    }

    if (!authorized) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '16px', padding: '40px' }}>
                <h2 style={{ color: 'var(--color-text-primary)', fontSize: '24px' }}>🔒 Admin Access Required</h2>
                {debugMsg && <p style={{ color: '#ef4444', fontSize: '14px', textAlign: 'center', maxWidth: '600px', wordBreak: 'break-word', background: 'rgba(239,68,68,0.08)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(239,68,68,0.2)' }}>{debugMsg}</p>}
                <Link href="/" style={{ color: 'var(--color-primary)', fontSize: '14px', marginTop: '8px' }}>← Back to Site</Link>
            </div>
        );
    }

    return (
        <div className={styles.adminLayout}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarTop}>
                    <div className={styles.logo}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/logo.png" alt="Damu Agencies" className={styles.logoImage} />
                        <span className={styles.logoText}>Admin</span>
                    </div>
                </div>

                <nav className={styles.nav}>
                    {adminNav.map(item => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${styles.navItem} ${pathname === item.href ? styles.navActive : ''}`}
                        >
                            <span className={styles.navIcon}>{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className={styles.sidebarBottom}>
                    <Link href="/" className={styles.backLink}>← Back to Site</Link>
                </div>
            </aside>

            <main className={styles.content}>
                {children}
            </main>
        </div>
    );
}
