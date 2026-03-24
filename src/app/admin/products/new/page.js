'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { createProduct, uploadProductImage } from '@/lib/supabase/products';
import styles from './page.module.css';

const categoryOptions = [
    { id: 'moisture-meters', name: 'Moisture Meters' },
    { id: 'testing-machines', name: 'Testing Machines' },
    { id: 'industrial-equipment', name: 'Industrial Equipment' },
];

export default function AddProductPage() {
    const router = useRouter();
    const supabase = createClient();
    const [saving, setSaving] = useState(false);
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

    function generateSlug(name) {
        return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    function handleNameChange(name) {
        setForm(f => ({ ...f, name, slug: generateSlug(name) }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setSaving(true);

        let imageUrl = form.imageUrl;

        // Upload image if file selected
        if (imageFile) {
            const { url, error: uploadError } = await uploadProductImage(supabase, imageFile);
            if (uploadError) {
                setError('Image upload failed: ' + uploadError.message);
                setSaving(false);
                return;
            }
            imageUrl = url;
        }

        // Parse specifications JSON
        let specs = {};
        if (form.specifications.trim()) {
            try {
                specs = JSON.parse(form.specifications);
            } catch {
                setError('Specifications must be valid JSON, e.g. {"Key": "Value"}');
                setSaving(false);
                return;
            }
        }

        const { error: createError } = await createProduct(supabase, {
            ...form,
            imageUrl,
            specifications: specs,
        });

        if (createError) {
            setError('Error creating product: ' + createError.message);
            setSaving(false);
        } else {
            router.push('/admin/products');
        }
    }

    return (
        <div className={styles.page}>
            <h1 className={styles.title}>Add New Product</h1>
            <span className={styles.monoLabel}>CREATE_PRODUCT</span>

            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGrid}>
                    <div className={styles.field}>
                        <label className={styles.label}>Product Name *</label>
                        <input
                            type="text"
                            className={styles.input}
                            value={form.name}
                            onChange={(e) => handleNameChange(e.target.value)}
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
                        <label className={styles.label}>Image Upload</label>
                        <input
                            type="file"
                            className={styles.input}
                            accept="image/*"
                            onChange={(e) => setImageFile(e.target.files[0])}
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>Image URL (if not uploading)</label>
                        <input
                            type="text"
                            className={styles.input}
                            value={form.imageUrl}
                            onChange={(e) => setForm(f => ({ ...f, imageUrl: e.target.value }))}
                            placeholder="/images/products/my-product.jpg"
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>3D Model URL (optional)</label>
                        <input
                            type="text"
                            className={styles.input}
                            value={form.modelUrl}
                            onChange={(e) => setForm(f => ({ ...f, modelUrl: e.target.value }))}
                            placeholder="/models/model.glb"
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
                        placeholder='{"Key": "Value", "Model": "XYZ-100"}'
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
                        {saving ? 'CREATING...' : 'CREATE PRODUCT'}
                    </button>
                    <button type="button" className={styles.cancelBtn} onClick={() => router.push('/admin/products')}>
                        CANCEL
                    </button>
                </div>
            </form>
        </div>
    );
}
