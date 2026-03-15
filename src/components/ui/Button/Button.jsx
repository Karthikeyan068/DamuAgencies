'use client';
import styles from './Button.module.css';
import Link from 'next/link';

export default function Button({ children, variant = 'primary', href, onClick, fullWidth, type = 'button', disabled }) {
    const className = [
        styles.button,
        styles[variant],
        fullWidth ? styles.fullWidth : '',
        disabled ? styles.disabled : '',
    ].filter(Boolean).join(' ');

    if (href) {
        return (
            <Link href={href} className={className}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} className={className} onClick={onClick} disabled={disabled}>
            {children}
        </button>
    );
}
