import { notFound } from 'next/navigation';
import { blogs } from '@/lib/blogs';
import ScrollReveal from '@/components/ui/ScrollReveal';
import styles from './page.module.css';

export default function BlogPost({ params }) {
    const { slug } = params;
    const blog = blogs.find((b) => b.slug === slug);

    if (!blog) {
        notFound();
    }

    return (
        <div className={styles.page}>
            <div className="container">
                <ScrollReveal>
                    <div className={styles.header}>
                        <div className={styles.meta}>
                            <span className={styles.tag}>{blog.tag}</span>
                            <span className={styles.date}>{blog.date}</span>
                        </div>
                        <h1 className={styles.title}>{blog.title}</h1>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                    <div className={styles.content}>
                        {blog.content.split('\n\n').map((paragraph, index) => {
                            if (paragraph.startsWith('### ')) {
                                return <h3 key={index} className={styles.heading}>{paragraph.replace('### ', '')}</h3>;
                            }
                            return <p key={index} className={styles.paragraph}>{paragraph}</p>;
                        })}
                    </div>
                </ScrollReveal>
            </div>
        </div>
    );
}

export function generateStaticParams() {
    return blogs.map((blog) => ({
        slug: blog.slug,
    }));
}
