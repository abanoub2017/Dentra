/**
 * Get the uppercase initials (max 2 chars) from a full name.
 */
export function getInitials(name: string): string {
    return name
        .split(' ')
        .slice(0, 2)
        .map((n) => n[0])
        .join('')
        .toUpperCase();
}
