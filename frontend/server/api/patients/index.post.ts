export default defineEventHandler((event) => {
    return proxyToBackend(event, 'api/patients');
});
