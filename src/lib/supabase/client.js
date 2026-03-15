import { createBrowserClient } from '@supabase/ssr';

let client = null;

export function createClient() {
    if (client) return client;

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    // Return a mock client if env vars are not configured
    if (!url || !key || url === 'your-project-url-here' || !url.startsWith('http')) {
        return createMockClient();
    }

    client = createBrowserClient(url, key);
    return client;
}

// Mock client that returns empty data — allows the app to work without Supabase
function createMockClient() {
    const noop = () => ({ data: null, error: { message: 'Supabase not configured' } });
    const noopChain = () => ({
        select: () => noopChain(),
        insert: () => noopChain(),
        update: () => noopChain(),
        delete: () => noopChain(),
        eq: () => noopChain(),
        single: () => noop(),
        order: () => noopChain(),
        then: (cb) => cb(noop()),
        data: null,
        error: null,
    });

    return {
        from: () => noopChain(),
        auth: {
            getUser: async () => ({ data: { user: null }, error: null }),
            signInWithPassword: async () => ({ error: { message: 'Supabase not configured. Add your keys to .env.local' } }),
            signUp: async () => ({ error: { message: 'Supabase not configured. Add your keys to .env.local' } }),
            signOut: async () => ({}),
            onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => { } } } }),
            exchangeCodeForSession: async () => ({}),
        },
        storage: {
            from: () => ({
                upload: async () => ({ error: { message: 'Supabase not configured' } }),
                getPublicUrl: () => ({ data: { publicUrl: '' } }),
            }),
        },
    };
}
