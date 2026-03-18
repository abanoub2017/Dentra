import type { H3Event } from 'h3';

/**
 * Proxy a request from Nitro server to the NestJS backend.
 * Reads the API base URL from runtime config (server-only).
 */
export async function proxyToBackend(event: H3Event, path: string) {
    const config = useRuntimeConfig();
    const apiUrl = config.apiUrl as string;
    const targetUrl = `${apiUrl}/${path}`;

    return proxyRequest(event, targetUrl);
}
