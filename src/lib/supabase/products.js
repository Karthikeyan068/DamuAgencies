// Product data utilities — fetches from Supabase, falls back to static data
import { products as staticProducts, categories as staticCategories } from '@/lib/productData';

// Try to fetch from Supabase, fallback to static data
export async function getProducts(supabase) {
    try {
        const { data, error } = await supabase
            .from('products')
            .select('*, categories(name)')
            .eq('is_visible', true)
            .order('sort_order', { ascending: true });

        if (error || !data || data.length === 0) {
            return staticProducts.filter(p => p.isVisible);
        }

        return data.map(p => ({
            id: p.id,
            slug: p.slug,
            name: p.name,
            shortDescription: p.short_description,
            description: p.description,
            categoryId: p.category_id,
            categoryName: p.categories?.name || p.category_id,
            isAvailable: p.is_available,
            isVisible: p.is_visible,
            imageUrl: p.image_url,
            modelUrl: p.model_url,
            specifications: p.specifications || {},
        }));
    } catch {
        return staticProducts.filter(p => p.isVisible);
    }
}

export async function getProductBySlug(supabase, slug) {
    try {
        const { data, error } = await supabase
            .from('products')
            .select('*, categories(name)')
            .eq('slug', slug)
            .single();

        if (error || !data) {
            const staticProduct = staticProducts.find(p => p.slug === slug);
            return staticProduct || null;
        }

        return {
            id: data.id,
            slug: data.slug,
            name: data.name,
            shortDescription: data.short_description,
            description: data.description,
            categoryId: data.category_id,
            categoryName: data.categories?.name || data.category_id,
            isAvailable: data.is_available,
            isVisible: data.is_visible,
            imageUrl: data.image_url,
            modelUrl: data.model_url,
            specifications: data.specifications || {},
        };
    } catch {
        const staticProduct = staticProducts.find(p => p.slug === slug);
        return staticProduct || null;
    }
}

export async function getCategories(supabase) {
    try {
        const { data, error } = await supabase
            .from('categories')
            .select('*')
            .order('sort_order', { ascending: true });

        if (error || !data || data.length === 0) {
            return staticCategories;
        }

        return [{ id: 'all', name: 'All Products' }, ...data];
    } catch {
        return staticCategories;
    }
}

// Admin: get ALL products including hidden ones
export async function getAllProducts(supabase) {
    try {
        const { data, error } = await supabase
            .from('products')
            .select('*, categories(name)')
            .order('sort_order', { ascending: true });

        if (error || !data) return staticProducts;
        return data;
    } catch {
        return staticProducts;
    }
}

// Admin: create product
export async function createProduct(supabase, product) {
    const { data, error } = await supabase
        .from('products')
        .insert({
            slug: product.slug,
            name: product.name,
            short_description: product.shortDescription,
            description: product.description,
            category_id: product.categoryId,
            is_available: product.isAvailable ?? true,
            is_visible: product.isVisible ?? true,
            image_url: product.imageUrl,
            model_url: product.modelUrl || null,
            specifications: product.specifications || {},
        })
        .select()
        .single();

    return { data, error };
}

// Admin: update product
export async function updateProduct(supabase, id, product) {
    const { data, error } = await supabase
        .from('products')
        .update({
            name: product.name,
            slug: product.slug,
            short_description: product.shortDescription,
            description: product.description,
            category_id: product.categoryId,
            is_available: product.isAvailable,
            is_visible: product.isVisible,
            image_url: product.imageUrl,
            model_url: product.modelUrl || null,
            specifications: product.specifications || {},
            updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

    return { data, error };
}

// Admin: delete product
export async function deleteProduct(supabase, id) {
    const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

    return { error };
}

// Upload image to Supabase Storage
export async function uploadProductImage(supabase, file) {
    const ext = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error } = await supabase.storage
        .from('product-images')
        .upload(fileName, file);

    if (error) return { url: null, error };

    const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(fileName);

    return { url: publicUrl, error: null };
}
