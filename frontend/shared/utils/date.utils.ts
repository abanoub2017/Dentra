/**
 * Format a date string to a localized display format.
 */
export function formatDate(dateStr: string, locale: string = 'ar-EG'): string {
    return new Date(dateStr).toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

/**
 * Format a date string to a short format (YYYY-MM-DD).
 */
export function formatDateShort(dateStr: string): string {
    return new Date(dateStr).toISOString().split('T')[0];
}
