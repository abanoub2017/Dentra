/**
 * Format a number as currency (EGP).
 */
export function formatCurrency(amount: number, locale: string = 'ar-EG'): string {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'EGP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(amount);
}
