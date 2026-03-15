'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import styles from './Header.module.css';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/products', label: 'Products' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/blogs', label: 'Blogs' },
    { href: '/contact', label: 'Contact' },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [authChecked, setAuthChecked] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    const checkUser = useCallback(async () => {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
        setAuthChecked(true);

        if (user) {
            // Check if admin
            const { data: profile } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', user.id)
                .single();
            setIsAdmin(profile?.role === 'admin');
        } else {
            setIsAdmin(false);
        }
    }, [supabase]);

    useEffect(() => {
        checkUser();
    }, [pathname, checkUser]);

    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            setAuthChecked(true);
            if (!session?.user) setIsAdmin(false);
        });
        return () => subscription.unsubscribe();
    }, [supabase]);

    async function handleLogout() {
        await supabase.auth.signOut();
        setUser(null);
        setIsAdmin(false);
        router.push('/');
        router.refresh();
    }

    const isLoggedIn = authChecked && user;

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.inner}>
                <Link href="/" className={styles.logo}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/logo.png" alt="Damu Agencies" className={styles.logoImage} />
                </Link>

                <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
                    <button className={styles.closeBtn} onClick={() => setMenuOpen(false)} aria-label="Close menu">
                        ✕
                    </button>
                    {navLinks.map(link => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`${styles.navLink} ${pathname === link.href ? styles.active : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className={styles.mobileAuth}>
                        {isLoggedIn ? (
                            <>
                                {isAdmin ? (
                                    <>
                                        <Link href="/admin" className={styles.adminBtnMobile}>⚙️ Admin</Link>
                                        <button className={styles.signupBtnMobile} onClick={handleLogout}>Logout</button>
                                    </>
                                ) : (
                                    <>
                                        <Link href="/profile" className={styles.loginBtnMobile}>👤 Profile</Link>
                                        <button className={styles.signupBtnMobile} onClick={handleLogout}>Logout</button>
                                    </>
                                )}
                            </>
                        ) : (
                            <>
                                <Link href="/login" className={styles.loginBtnMobile}>Login</Link>
                                <Link href="/signup" className={styles.signupBtnMobile}>Sign Up</Link>
                            </>
                        )}
                    </div>
                </nav>

                {menuOpen && <div className={styles.overlay} onClick={() => setMenuOpen(false)} />}

                <div className={styles.actions}>
                    {isLoggedIn ? (
                        <>
                            {isAdmin ? (
                                <>
                                    <Link href="/admin" className={styles.adminBtn}>⚙️ Admin</Link>
                                    <button className={styles.signupBtn} onClick={handleLogout}>Logout</button>
                                </>
                            ) : (
                                <>
                                    <Link href="/profile" className={styles.loginBtn}>👤 Profile</Link>
                                    <button className={styles.signupBtn} onClick={handleLogout}>Logout</button>
                                </>
                            )}
                        </>
                    ) : (
                        <>
                            <Link href="/login" className={styles.loginBtn}>Login</Link>
                            <Link href="/signup" className={styles.signupBtn}>Sign Up</Link>
                        </>
                    )}
                </div>

                <button className={styles.hamburger} onClick={() => setMenuOpen(true)} aria-label="Open menu">
                    <span /><span /><span />
                </button>
            </div>
        </header>
    );
}
