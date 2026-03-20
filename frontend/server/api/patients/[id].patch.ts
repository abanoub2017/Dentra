const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default defineEventHandler((event) => {
    const id = getRouterParam(event, 'id');
    if (!id || !UUID_RE.test(id)) {
        throw createError({ statusCode: 400, statusMessage: 'Invalid ID format' });
    }
    return proxyToBackend(event, `api/patients/${id}`);
});
