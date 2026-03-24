import { useDark, useToggle } from '@vueuse/core';

const isDark = useDark({
    storageKey: 'dentra_theme',
    valueDark: 'dark',
    valueLight: 'light',
});

const toggleDark = useToggle(isDark);

export function useDarkMode() {
    return { isDark, toggleDark };
}
