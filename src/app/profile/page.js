'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import styles from './page.module.css';

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ full_name: '', company: '', phone: '' });
    const [saving, setSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');
    const [saveError, setSaveError] = useState('');
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        async function loadProfile() {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                router.push('/login');
                return;
            }
            setUser(user);

            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (data) {
                setProfile(data);
                setForm({
                    full_name: data.full_name || '',
                    company: data.company || '',
                    phone: data.phone || '',
                });
            }
            setLoading(false);
        }
        loadProfile();
    }, []);

    async function handleSave() {
        setSaving(true);
        setSaveMessage('');
        setSaveError('');

        try {
            const updateData = {
                full_name: form.full_name,
                company: form.company,
                phone: form.phone,
                updated_at: new Date().toISOString(),
            };

            const { data, error } = await supabase
                .from('profiles')
                .update(updateData)
                .eq('id', user.id)
                .select()
                .single();

            if (error) {
                console.error('Profile update error:', error);
                setSaveError('Failed to save: ' + error.message);
                setSaving(false);
                return;
            }

            // Update local state with the returned data
            setProfile(data || { ...profile, ...form });
            setEditing(false);
            setSaveMessage('✅ Profile saved successfully!');

            // Auto-clear success message after 4 seconds
            setTimeout(() => setSaveMessage(''), 4000);
        } catch (err) {
            console.error('Profile save exception:', err);
            setSaveError('An unexpected error occurred. Please try again.');
        }

        setSaving(false);
    }

    async function handleLogout() {
        await supabase.auth.signOut();
        router.push('/');
        router.refresh();
    }

    if (loading) {
        return (
            <div className={styles.page}>
                <div className={styles.loadingContainer}>
                    <div className={styles.spinner} />
                    <p>Loading profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className="container">
                <div className={styles.header}>
                    <div>
                        <span className={styles.monoLabel}>USER_PROFILE</span>
                        <h1 className={styles.title}>{profile?.full_name || 'User'}</h1>
                        <p className={styles.email}>{user?.email}</p>
                        {profile?.role === 'admin' && (
                            <span className={styles.adminBadge}>ADMIN</span>
                        )}
                    </div>
                    <div className={styles.headerActions}>
                        {!editing && (
                            <button className={styles.editBtn} onClick={() => { setEditing(true); setSaveMessage(''); setSaveError(''); }}>
                                ✏️ Edit Profile
                            </button>
                        )}
                        {profile?.role !== 'admin' && (
                            <button className={styles.logoutBtn} onClick={handleLogout}>
                                Logout
                            </button>
                        )}
                    </div>
                </div>

                {/* Success / Error messages */}
                {saveMessage && <div className={styles.successBanner}>{saveMessage}</div>}
                {saveError && <div className={styles.errorBanner}>{saveError}</div>}

                <div className={styles.content}>
                    {editing ? (
                        <div className={styles.editForm}>
                            <div className={styles.field}>
                                <label className={styles.label}>Full Name</label>
                                <input
                                    type="text"
                                    className={styles.input}
                                    value={form.full_name}
                                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                                />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Company</label>
                                <input
                                    type="text"
                                    className={styles.input}
                                    value={form.company}
                                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                                />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Phone</label>
                                <input
                                    type="tel"
                                    className={styles.input}
                                    value={form.phone}
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                />
                            </div>
                            <div className={styles.editActions}>
                                <button className={styles.saveBtn} onClick={handleSave} disabled={saving}>
                                    {saving ? '⏳ SAVING...' : '💾 SAVE CHANGES'}
                                </button>
                                <button className={styles.cancelBtn} onClick={() => { setEditing(false); setSaveError(''); }}>
                                    CANCEL
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className={styles.infoGrid}>
                            <div className={styles.infoCard}>
                                <span className={styles.infoLabel}>Full Name</span>
                                <span className={styles.infoValue}>{profile?.full_name || '—'}</span>
                            </div>
                            <div className={styles.infoCard}>
                                <span className={styles.infoLabel}>Email</span>
                                <span className={styles.infoValue}>{user?.email}</span>
                            </div>
                            <div className={styles.infoCard}>
                                <span className={styles.infoLabel}>Company</span>
                                <span className={styles.infoValue}>{profile?.company || '—'}</span>
                            </div>
                            <div className={styles.infoCard}>
                                <span className={styles.infoLabel}>Phone</span>
                                <span className={styles.infoValue}>{profile?.phone || '—'}</span>
                            </div>
                            <div className={styles.infoCard}>
                                <span className={styles.infoLabel}>Role</span>
                                <span className={styles.infoValue}>{profile?.role || 'user'}</span>
                            </div>
                            <div className={styles.infoCard}>
                                <span className={styles.infoLabel}>Member Since</span>
                                <span className={styles.infoValue}>
                                    {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : '—'}
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
