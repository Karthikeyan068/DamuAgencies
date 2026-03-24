'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { updateProduct, uploadProductImage } from '@/lib/supabase/products';
import styles from '../../new/page.module.css';

const categoryOptions = [
    { id: 'moisture-meters', name: 'Moisture Meters' },
    { id: 'testing-machines', name: 'Testing Machines' },
    { id: 'industrial-equipment', name: 'Industrial Equipment' },
];

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const productId = params.id;
    const supabase = createClient();
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [form, setForm] = useState({
        name: '',
        slug: '',
        shortDescription: '',
        description: '',
        categoryId: 'moisture-meters',
        isAvailable: true,
        isVisible: true,
        imageUrl: '',
        modelUrl: '',
        specifications: '',
    });

    useEffect(() => {
        async function loadProduct() {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .eq('id', productId)
                .single();

            if (error || !data) {
                setError('Product not found');
                setLoading(false);
                return;
            }

            setForm({
                name: data.name || '',
                slug: data.slug || '',
                shortDescription: data.short_description || '',
                description: data.description || '',
                categoryId: data.category_id || 'moisture-meters',
                isAvailable: data.is_available ?? true,
                isVisible: data.is_visible ?? true,
                imageUrl: data.image_url || '',
                modelUrl: data.model_url || '',
                specifications: data.specifications ? JSON.stringify(data.specifications, null, 2) : '',
            });
            setLoading(false);
        }
        loadProduct();
    }, [productId]);

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setSaving(true);

        let imageUrl = form.imageUrl;

        if (imageFile) {
            const { url, error: uploadError } = await uploadProductImage(supabase, imageFile);
            if (uploadError) {
                setError('Image upload failed: ' + uploadError.message);
                setSaving(false);
                return;
            }
            imageUrl = url;
        }

        let specs = {};
        if (form.specifications.trim()) {
            try {
                specs = JSON.parse(form.specifications);
            } catch {
                setError('Specifications must be valid JSON');
                setSaving(false);
                return;
            }
        }

        const { error: updateError } = await updateProduct(supabase, productId, {
            ...form,
            imageUrl,
            specifications: specs,
        });

        if (updateError) {
            setError('Error updating: ' + updateError.message);
            setSaving(false);
        } else {
            router.push('/admin/products');
        }
    }

    if (loading) {
        return <div className={styles.page}><p style={{ color: 'var(--color-text-muted)' }}>Loading product...</p></div>;
    }

    return (
        <div className={styles.page}>
            <h1 className={styles.title}>Edit Product</h1>
            <span className={styles.monoLabel}>UPDATE_PRODUCT</span>

            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGrid}>
                    <div className={styles.field}>
                        <label className={styles.label}>Product Name *</label>
                        <input
                            type="text"
                            className={styles.input}
                            value={form.name}
                            onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                            required
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>Slug *</label>
                        <input
                            type="text"
                            className={styles.input}
                            value={form.slug}
                            onChange={(e) => setForm(f => ({ ...f, slug: e.target.value }))}
                            required
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>Category</label>
                        <select
                            className={styles.input}
                            value={form.categoryId}
                            onChange={(e) => setForm(f => ({ ...f, categoryId: e.target.value }))}
                        >
                            {categoryOptions.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>Upload New Image</label>
                        <input
                            type="file"
                            className={styles.input}
                            accept="image/*"
                            onChange={(e) => setImageFile(e.target.files[0])}
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>Image URL</label>
                        <input
                            type="text"
                            className={styles.input}
                            value={form.imageUrl}
                            onChange={(e) => setForm(f => ({ ...f, imageUrl: e.target.value }))}
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>3D Model URL (optional)</label>
                        <input
                            type="text"
                            className={styles.input}
                            value={form.modelUrl}
                            onChange={(e) => setForm(f => ({ ...f, modelUrl: e.target.value }))}
                        />
                    </div>
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Short Description</label>
                    <textarea
                        className={styles.textarea}
                        value={form.shortDescription}
                        onChange={(e) => setForm(f => ({ ...f, shortDescription: e.target.value }))}
                        rows={2}
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Full Description</label>
                    <textarea
                        className={styles.textarea}
                        value={form.description}
                        onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))}
                        rows={5}
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Specifications (JSON)</label>
                    <textarea
                        className={styles.textarea}
                        value={form.specifications}
                        onChange={(e) => setForm(f => ({ ...f, specifications: e.target.value }))}
                        rows={4}
                    />
                </div>

                <div className={styles.checkboxRow}>
                    <label className={styles.checkboxLabel}>
                        <input
                            type="checkbox"
                            checked={form.isAvailable}
                            onChange={(e) => setForm(f => ({ ...f, isAvailable: e.target.checked }))}
                        />
                        Available
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input
                            type="checkbox"
                            checked={form.isVisible}
                            onChange={(e) => setForm(f => ({ ...f, isVisible: e.target.checked }))}
                        />
                        Visible on site
                    </label>
                </div>

                {error && <p className={styles.error}>{error}</p>}

                <div className={styles.formActions}>
                    <button type="submit" className={styles.submitBtn} disabled={saving}>
                        {saving ? 'SAVING...' : 'UPDATE PRODUCT'}
                    </button>
                    <button type="button" className={styles.cancelBtn} onClick={() => router.push('/admin/products')}>
                        CANCEL
                    </button>
                </div>
            </form>
        </div>
    );
}
