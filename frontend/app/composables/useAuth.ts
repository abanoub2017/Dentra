import type { User, LoginRequest, AuthTokens } from '~/shared/types/auth.types';

interface AuthState {
    user: User | null;
    accessToken: string | null;
    refreshToken: string | null;
}

const authState = reactive<AuthState>({
    user: null,
    accessToken: null,
    refreshToken: null,
});

export function useAuth() {
    const router = useRouter();

    const isLoggedIn = computed(() => !!authState.accessToken);
    const user = computed(() => authState.user);
    const role = computed(() => authState.user?.role ?? null);
    const clinicId = computed(() => authState.user?.clinicId ?? null);
    const token = computed(() => authState.accessToken);

    function loadFromStorage() {
        if (import.meta.server) return;
        const stored = localStorage.getItem('dentra_auth');
        if (stored) {
            try {
                const parsed = JSON.parse(stored) as AuthState;
                authState.user = parsed.user;
                authState.accessToken = parsed.accessToken;
                authState.refreshToken = parsed.refreshToken;
            } catch {
                localStorage.removeItem('dentra_auth');
            }
        } else {
            authState.user = null;
            authState.accessToken = null;
            authState.refreshToken = null;
        }
    }

    function saveToStorage() {
        if (import.meta.server) return;
        localStorage.setItem('dentra_auth', JSON.stringify({
            user: authState.user,
            accessToken: authState.accessToken,
            refreshToken: authState.refreshToken,
        }));
    }

    function clearAuth() {
        authState.user = null;
        authState.accessToken = null;
        authState.refreshToken = null;
        if (!import.meta.server) {
            localStorage.removeItem('dentra_auth');
        }
    }

    async function login(email: string, password: string) {
        const body: LoginRequest = { email, password };
        const data = await $fetch<AuthTokens & { user: User }>('/api/auth/login', {
            method: 'POST',
            body,
        });

        authState.user = data.user;
        authState.accessToken = data.accessToken;
        authState.refreshToken = data.refreshToken;
        saveToStorage();

        return data;
    }

    async function refreshAccessToken() {
        if (!authState.refreshToken) {
            clearAuth();
            throw new Error('No refresh token');
        }

        try {
            const data = await $fetch<{ accessToken: string }>('/api/auth/refresh', {
                method: 'POST',
                body: { refreshToken: authState.refreshToken },
            });

            authState.accessToken = data.accessToken;
            saveToStorage();
            return data.accessToken;
        } catch {
            clearAuth();
            throw new Error('Refresh failed');
        }
    }

    async function logout() {
        try {
            await $fetch('/api/auth/logout', { method: 'POST' });
        } catch {
            // Ignore errors on logout
        }
        clearAuth();
        const localePath = useLocalePath();
        await router.push(localePath('/login'));
    }

    async function fetchWithAuth<T>(url: string, opts: Parameters<typeof $fetch>[1] = {}) {
        if (!authState.accessToken) throw new Error('Not authenticated');

        try {
            return await $fetch<T>(url, {
                ...opts,
                headers: {
                    ...opts.headers,
                    Authorization: `Bearer ${authState.accessToken}`,
                },
            });
        } catch (err: unknown) {
            if (err && typeof err === 'object' && 'statusCode' in err && (err as { statusCode: number }).statusCode === 401) {
                try {
                    await refreshAccessToken();
                    return await $fetch<T>(url, {
                        ...opts,
                        headers: {
                            ...opts.headers,
                            Authorization: `Bearer ${authState.accessToken}`,
                        },
                    });
                } catch {
                    clearAuth();
                    const localePath = useLocalePath();
                    await router.push(localePath('/login'));
                    throw err;
                }
            }
            throw err;
        }
    }

    // Load auth state on init
    loadFromStorage();

    return {
        user,
        isLoggedIn,
        role,
        clinicId,
        token,
        login,
        logout,
        refreshAccessToken,
        fetchWithAuth,
        loadFromStorage,
    };
}
