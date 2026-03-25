'use client';
import { use, useState, lazy, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ScrollReveal from '@/components/ui/ScrollReveal';
import Badge from '@/components/ui/Badge/Badge';
import Button from '@/components/ui/Button/Button';
import { getProductBySlug } from '@/lib/productData';
import { createClient } from '@/lib/supabase/client';
import { createInquiry } from '@/lib/supabase/inquiries';
import styles from './page.module.css';

const ARViewer = lazy(() => import('@/components/ui/ARViewer/ARViewer'));

function getModelUrl(product) {
    // Use product-specific modelUrl if available
    if (product.modelUrl) return product.modelUrl;

    // Fallback: guess from imageUrl for legacy/unmapped products
    const lowerUrl = (product.imageUrl || '').toLowerCase();
    if (lowerUrl.includes('caliper')) return '/models/caliper.glb';
    if (lowerUrl.includes('gmt')) return '/models/gmt_taiwan.glb';
    if (lowerUrl.includes('lds1g') || lowerUrl.includes('lds-1g')) return '/models/grain_moisture_meter.glb';
    if (lowerUrl.includes('digital-grain')) return '/models/oga.glb';

    return '/models/chinese.glb';
}

export default function ProductDetailPage({ params }) {
    const resolvedParams = use(params);
    const product = getProductBySlug(resolvedParams.slug);
    const [arOpen, setArOpen] = useState(false);
    const [inquiryState, setInquiryState] = useState('idle'); // idle | loading | success | error
    const [inquiryMsg, setInquiryMsg] = useState('');
    const supabase = createClient();

    if (!product) {
        notFound();
    }

    async function handleInterested() {
        setInquiryState('loading');
        setInquiryMsg('');

        // Check if user is logged in
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            setInquiryState('error');
            setInquiryMsg('Please login first to submit an inquiry.');
            return;
        }

        // Get user profile for name/email/phone
        const { data: profile } = await supabase
            .from('profiles')
            .select('full_name, phone')
            .eq('id', user.id)
            .single();

        // Find the product UUID from the products table by slug
        let productId = null;
        const { data: dbProduct } = await supabase
            .from('products')
            .select('id')
            .eq('slug', product.slug)
            .single();

        if (dbProduct) {
            productId = dbProduct.id;
        }

        const { error } = await createInquiry(supabase, {
            userId: user.id,
            productId: productId,
            name: profile?.full_name || user.email,
            email: user.email,
            phone: profile?.phone || null,
            message: `I'm interested in: ${product.name}`,
        });

        if (error) {
            setInquiryState('error');
            setInquiryMsg('Failed to submit inquiry: ' + error.message);
        } else {
            setInquiryState('success');
            setInquiryMsg('✅ Inquiry submitted! Our team will contact you soon.');
        }
    }

    const specs = product.specifications ? Object.entries(product.specifications) : [];
    const hasModel = true;
    const currentModelUrl = getModelUrl(product);

    return (
        <div className={styles.page}>
            <div className="container">
                {/* Breadcrumb */}
                <div className={styles.breadcrumb}>
                    <Link href="/products" className={styles.breadcrumbLink}>Products</Link>
                    <span className={styles.breadcrumbSep}>/</span>
                    <span className={styles.breadcrumbCurrent}>{product.name}</span>
                </div>

                {/* Main content */}
                <div className={styles.mainGrid}>
                    <ScrollReveal>
                        <div className={styles.imageSection}>
                            <div className={styles.imageContainer}>
                                <Image
                                    src={product.imageUrl}
                                    alt={product.name}
                                    width={600}
                                    height={500}
                                    className={styles.productImage}
                                    style={{ objectFit: 'contain' }}
                                    priority
                                />
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <div className={styles.infoSection}>
                            <span className={styles.categoryLabel}>{product.categoryName}</span>
                            <h1 className={styles.productName}>{product.name}</h1>
                            <Badge variant={product.isAvailable ? 'available' : 'unavailable'}>
                                {product.isAvailable ? 'Available' : 'Unavailable'}
                            </Badge>
                            <p className={styles.shortDesc}>{product.shortDescription}</p>

                            <div className={styles.actions}>
                                <Button
                                    variant="primary"
                                    fullWidth
                                    onClick={handleInterested}
                                    disabled={inquiryState === 'loading' || inquiryState === 'success'}
                                >
                                    {inquiryState === 'loading' ? '⏳ SUBMITTING...' :
                                        inquiryState === 'success' ? '✅ INQUIRY SENT' :
                                            "I\u0027M INTERESTED"}
                                </Button>

                                {/* Inquiry feedback message */}
                                {inquiryMsg && (
                                    <div className={inquiryState === 'success' ? styles.inquirySuccess : styles.inquiryError}>
                                        {inquiryMsg}
                                        {inquiryState === 'error' && inquiryMsg.includes('login') && (
                                            <Link href="/login" className={styles.loginLink}> → Login here</Link>
                                        )}
                                    </div>
                                )}

                                {/* AR Preview Button */}
                                {hasModel ? (
                                    <button
                                        className={styles.arButton}
                                        onClick={() => setArOpen(true)}
                                    >
                                        <span className={styles.arButtonIcon}>🔮</span>
                                        <span className={styles.arButtonText}>
                                            <span className={styles.arButtonLabel}>PREVIEW IN AR</span>
                                            <span className={styles.arButtonSub}>View 3D model with your camera</span>
                                        </span>
                                    </button>
                                ) : (
                                    <button className={`${styles.arButton} ${styles.arButtonDisabled}`} disabled>
                                        <span className={styles.arButtonIcon}>🔮</span>
                                        <span className={styles.arButtonText}>
                                            <span className={styles.arButtonLabel}>3D MODEL COMING SOON</span>
                                            <span className={styles.arButtonSub}>AR preview not yet available</span>
                                        </span>
                                    </button>
                                )}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>

                {/* Specifications */}
                {specs.length > 0 && (
                    <ScrollReveal>
                        <section className={styles.specsSection}>
                            <h2 className={styles.specsTitle}>Technical Specifications</h2>
                            <div className={styles.specsTable}>
                                {specs.map(([key, value], i) => (
                                    <div key={key} className={`${styles.specRow} ${i % 2 === 0 ? styles.specRowEven : styles.specRowOdd}`}>
                                        <span className={styles.specKey}>{key}</span>
                                        <span className={styles.specValue}>{value}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </ScrollReveal>
                )}

                {/* Description */}
                <ScrollReveal>
                    <section className={styles.descSection}>
                        <h2 className={styles.descTitle}>Product Description</h2>
                        <p className={styles.descText}>{product.description}</p>
                    </section>
                </ScrollReveal>
            </div>

            {/* AR Overlay */}
            {arOpen && (
                <Suspense fallback={null}>
                    <ARViewer
                        modelUrl={currentModelUrl}
                        productName={product.name}
                        onClose={() => setArOpen(false)}
                    />
                </Suspense>
            )}
        </div>
    );
}
