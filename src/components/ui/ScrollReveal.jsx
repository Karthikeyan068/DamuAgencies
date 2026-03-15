'use client';
import { motion } from 'framer-motion';

export default function ScrollReveal({ children, delay = 0, className = '' }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)', scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay }}
            viewport={{ once: true, margin: '0px' }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
