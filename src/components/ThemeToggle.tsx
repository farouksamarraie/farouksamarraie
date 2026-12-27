"use client";
import React, { useSyncExternalStore } from "react";
import { MdOutlineDarkMode, MdOutlineLightMode } from 'react-icons/md';

type Theme = 'light' | 'dark';

// The "dark" class on <html> is the source of truth; layout.tsx sets it before first paint.
function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
}

const getTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
const getServerTheme = (): Theme | null => null;

function setTheme(theme: Theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
        window.localStorage.setItem('theme', theme);
    } catch {
        // Storage can be blocked; the theme still changes for this page.
    }
}

export default function ThemeToggle() {
    const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, getServerTheme);

    const Icon = theme === 'dark' ? MdOutlineLightMode : MdOutlineDarkMode;

    return (
        <button
            type="button"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="-mr-3 flex h-11 w-11 items-center justify-center hover:opacity-60"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
            {theme && <Icon className="h-5 w-5" aria-hidden="true" />}
        </button>
    );
}
