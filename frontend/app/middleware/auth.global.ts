export default defineNuxtRouteMiddleware((to) => {
    // Auth state lives in localStorage — skip on server
    if (import.meta.server) return;

    const { isLoggedIn, loadFromStorage } = useAuth();
    const localePath = useLocalePath();
    loadFromStorage();

    const loginPath = localePath('/login');
    const isLoginPage = to.path === loginPath || to.path === '/login';

    if (!isLoggedIn.value && !isLoginPage) {
        return navigateTo(loginPath);
    }

    if (isLoggedIn.value && isLoginPage) {
        return navigateTo(localePath('/dashboard'));
    }
});
