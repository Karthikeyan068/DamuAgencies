// Inquiry utilities for Supabase

// Create an inquiry (from product detail or contact form)
export async function createInquiry(supabase, inquiry) {
    const { data, error } = await supabase
        .from('inquiries')
        .insert({
            user_id: inquiry.userId || null,
            product_id: inquiry.productId || null,
            name: inquiry.name,
            email: inquiry.email,
            phone: inquiry.phone || null,
            message: inquiry.message || null,
            status: 'new',
        })
        .select()
        .single();

    return { data, error };
}

// Admin: get all inquiries
export async function getInquiries(supabase, status = null) {
    let query = supabase
        .from('inquiries')
        .select('*, products(name, slug)')
        .order('created_at', { ascending: false });

    if (status && status !== 'all') {
        query = query.eq('status', status);
    }

    const { data, error } = await query;
    return { data: data || [], error };
}

// Admin: update inquiry status
export async function updateInquiryStatus(supabase, id, status) {
    const { error } = await supabase
        .from('inquiries')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id);

    return { error };
}

// User: get own inquiries
export async function getUserInquiries(supabase, userId) {
    const { data, error } = await supabase
        .from('inquiries')
        .select('*, products(name, slug)')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

    return { data: data || [], error };
}
