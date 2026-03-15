import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.grid}>
                    {/* Company */}
                    <div className={styles.column}>
                        <div className={styles.footerLogo}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/logo.png" alt="Damu Agencies" className={styles.logoImage} />
                        </div>
                        <p className={styles.about}>
                            Precision industrial measurement & testing equipment since 1993. Trusted by industries across India.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Quick Links</h4>
                        <nav className={styles.links}>
                            <Link href="/">Home</Link>
                            <Link href="/about">About</Link>
                            <Link href="/products">Products</Link>
                            <Link href="/gallery">Gallery</Link>
                        </nav>
                    </div>

                    {/* Products */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Products</h4>
                        <nav className={styles.links}>
                            <Link href="/products?category=moisture-meters">Moisture Meters</Link>
                            <Link href="/products?category=testing-machines">Testing Machines</Link>
                            <Link href="/products?category=industrial-equipment">Industrial Equipment</Link>
                        </nav>
                    </div>

                    {/* Contact */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Contact</h4>
                        <div className={styles.contactInfo}>
                            <p>Ishwar Trade Centre</p>
                            <p>6, Srikanth Lane, Coimbatore, Tamil Nadu</p>
                            <p className={styles.contactLink}>+91 98765 43210</p>
                            <p className={styles.contactLink}>info@damuagencies.com</p>
                        </div>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>© 2025 Damu Agencies. All rights reserved.</p>
                    <div className={styles.bottomLinks}>
                        <Link href="#">Privacy Policy</Link>
                        <Link href="#">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
