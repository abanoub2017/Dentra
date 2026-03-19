export default defineNuxtPlugin(() => {
    if (import.meta.server) return;

    // The initial dark class is applied via an inline <head> script (see nuxt.config.ts)
    // to prevent FOUC. This plugin only handles sidebar state.

    const sidebar = localStorage.getItem('dentra_sidebar');
    if (sidebar === 'collapsed') {
        document.documentElement.setAttribute('data-sidebar', 'collapsed');
    }
});
