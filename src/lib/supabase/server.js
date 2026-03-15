import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createClient() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    // Return null-safe mock if env vars are not configured
    if (!url || !key || url === 'your-project-url-here' || !url.startsWith('http')) {
        return createMockServerClient();
    }

    const cookieStore = await cookies();

    return createServerClient(url, key, {
        cookies: {
            getAll() {
                return cookieStore.getAll();
            },
            setAll(cookiesToSet) {
                try {
                    cookiesToSet.forEach(({ name, value, options }) =>
                        cookieStore.set(name, value, options)
                    );
                } catch {
                    // Called from a Server Component — can't set cookies
                }
            },
        },
    });
}

function createMockServerClient() {
    const noop = () => ({ data: null, error: null });
    const noopChain = () => ({
        select: () => noopChain(),
        insert: () => noopChain(),
        update: () => noopChain(),
        delete: () => noopChain(),
        eq: () => noopChain(),
        single: () => noop(),
        order: () => noopChain(),
        data: null,
        error: null,
    });

    return {
        from: () => noopChain(),
        auth: {
            getUser: async () => ({ data: { user: null }, error: null }),
            exchangeCodeForSession: async () => ({}),
        },
    };
}
