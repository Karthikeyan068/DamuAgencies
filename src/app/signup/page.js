'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import styles from './page.module.css';

export default function SignupPage() {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [company, setCompany] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const supabase = createClient();

    async function handleSignup(e) {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        const { data, error: signUpError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { full_name: fullName, phone, company },
            },
        });

        if (signUpError) {
            setError(signUpError.message);
            setLoading(false);
            return;
        }

        // Upsert the profiles table — handles case where trigger hasn't created the row yet
        if (data?.user) {
            await supabase
                .from('profiles')
                .upsert({
                    id: data.user.id,
                    full_name: fullName,
                    company,
                    phone,
                }, { onConflict: 'id' });
        }

        setSuccess('Account created! Check your email for a confirmation link, or try logging in.');
        setLoading(false);
    }

    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <h1 className={styles.title}>Sign Up</h1>
                <span className={styles.monoLabel}>CREATE_ACCOUNT</span>

                <form className={styles.form} onSubmit={handleSignup}>
                    <div className={styles.field}>
                        <label className={styles.label}>Full Name *</label>
                        <input
                            type="text"
                            className={styles.input}
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="John Doe"
                            required
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>Email *</label>
                        <input
                            type="email"
                            className={styles.input}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="your@email.com"
                            required
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>Phone</label>
                        <input
                            type="tel"
                            className={styles.input}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98765 43210"
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>Company</label>
                        <input
                            type="text"
                            className={styles.input}
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Your company name"
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>Password *</label>
                        <input
                            type="password"
                            className={styles.input}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Min 6 characters"
                            required
                            minLength={6}
                        />
                    </div>

                    {error && <p className={styles.error}>{error}</p>}
                    {success && <p className={styles.success}>{success}</p>}

                    <button type="submit" className={styles.submitBtn} disabled={loading}>
                        {loading ? 'CREATING ACCOUNT...' : 'SIGN UP'}
                    </button>
                </form>

                <p className={styles.switchLink}>
                    Already have an account? <Link href="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}
