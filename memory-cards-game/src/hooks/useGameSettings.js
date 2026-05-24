import { useState, useEffect } from 'react';

const SETTINGS_KEY = 'memoryGameSettings';

// Налаштування за замовчуванням
const defaultSettings = {
    pairsCount: 6,
};

export const useGameSettings = () => {
    const [settings, setSettings] = useState(() => {
        try {
            const saved = localStorage.getItem(SETTINGS_KEY);
            return saved ? JSON.parse(saved) : defaultSettings;
        } catch {
            return defaultSettings;
        }
    });

    useEffect(() => {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    }, [settings]);

    return [settings, setSettings];

};