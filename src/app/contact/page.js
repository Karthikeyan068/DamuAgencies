'use client';
import { useState } from 'react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { createClient } from '@/lib/supabase/client';
import { createInquiry } from '@/lib/supabase/inquiries';
import styles from './page.module.css';

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const [sending, setSending] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const supabase = createClient();

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setSending(true);

        const { data: { user } } = await supabase.auth.getUser();

        const { error: createError } = await createInquiry(supabase, {
            userId: user?.id || null,
            productId: null,
            name: form.name,
            email: form.email,
            phone: form.phone,
            message: form.message,
        });

        if (createError) {
            setError('Failed to send message. Please try again.');
            setSending(false);
        } else {
            setSuccess(true);
            setForm({ name: '', email: '', phone: '', message: '' });
            setSending(false);
        }
    }

    return (
        <div className={styles.page}>
            <div className="container">
                <ScrollReveal>
                    <div className={styles.header}>
                        <span className={styles.monoLabel}>GET_IN_TOUCH</span>
                        <h1 className={styles.title}>Contact Us</h1>
                        <p className={styles.subtitle}>Connect with our technical team for industrial solutions</p>
                    </div>
                </ScrollReveal>

                <div className={styles.grid}>
                    <ScrollReveal>
                        <div className={styles.info}>
                            <div className={styles.infoBlock}>
                                <h3 className={styles.infoTitle}>📍 Office Address</h3>
                                <p>Ishwar Trade Centre</p>
                                <p>6, Srikanth Lane, Coimbatore</p>
                                <p>Tamil Nadu, India</p>
                            </div>
                            <div className={styles.infoBlock}>
                                <h3 className={styles.infoTitle}>📞 Phone</h3>
                                <p>+91 98765 43210</p>
                            </div>
                            <div className={styles.infoBlock}>
                                <h3 className={styles.infoTitle}>✉️ Email</h3>
                                <p>info@damuagencies.com</p>
                            </div>
                            <div className={styles.infoBlock}>
                                <h3 className={styles.infoTitle}>🕐 Business Hours</h3>
                                <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
                                <p>Sunday: Closed</p>
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <div className={styles.formWrapper}>
                            {success ? (
                                <div className={styles.successMessage}>
                                    <span className={styles.successIcon}>✅</span>
                                    <h3>Message Sent!</h3>
                                    <p>Our team will get back to you within 24 hours.</p>
                                    <button className={styles.resetBtn} onClick={() => setSuccess(false)}>
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <form className={styles.form} onSubmit={handleSubmit}>
                                    <h3 className={styles.formTitle}>Send Us a Message</h3>
                                    <div className={styles.formGrid}>
                                        <div className={styles.field}>
                                            <label className={styles.label}>Name *</label>
                                            <input
                                                type="text"
                                                className={styles.input}
                                                value={form.name}
                                                onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                                                placeholder="Your full name"
                                                required
                                            />
                                        </div>
                                        <div className={styles.field}>
                                            <label className={styles.label}>Email *</label>
                                            <input
                                                type="email"
                                                className={styles.input}
                                                value={form.email}
                                                onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                                                placeholder="your@email.com"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className={styles.field}>
                                        <label className={styles.label}>Phone</label>
                                        <input
                                            type="tel"
                                            className={styles.input}
                                            value={form.phone}
                                            onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))}
                                            placeholder="+91 98765 43210"
                                        />
                                    </div>
                                    <div className={styles.field}>
                                        <label className={styles.label}>Message *</label>
                                        <textarea
                                            className={styles.textarea}
                                            value={form.message}
                                            onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))}
                                            placeholder="Tell us about your requirements..."
                                            rows={5}
                                            required
                                        />
                                    </div>

                                    {error && <p className={styles.error}>{error}</p>}

                                    <button type="submit" className={styles.submitBtn} disabled={sending}>
                                        {sending ? 'SENDING...' : 'SEND MESSAGE'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </div>
    );
}
