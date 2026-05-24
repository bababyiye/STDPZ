import React, { useState, useEffect } from 'react';
import styles from './CookieConsent.module.css';

const CONSENT_KEY = 'cookie-consent';
const CONSENT_VERSION = '1.0';

/**
 * CookieConsent — GDPR-сумісний банер для керування cookies.
 *
 * Відображається при першому відвідуванні або якщо згода застаріла.
 * Зберігає вибір користувача у localStorage.
 *
 * @component
 * @example
 * <CookieConsent />
 */
const CookieConsent = () => {
    const [visible, setVisible] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(CONSENT_KEY);
            if (!saved) {
                setVisible(true);
                return;
            }
            const parsed = JSON.parse(saved);
            if (parsed.version !== CONSENT_VERSION) {
                setVisible(true);
            }
        } catch {
            setVisible(true);
        }
    }, []);

    const saveConsent = (functional, analytics) => {
        const consent = {
            version: CONSENT_VERSION,
            timestamp: new Date().toISOString(),
            functional,
            analytics,
        };
        localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
        setVisible(false);
    };

    const handleAcceptAll = () => saveConsent(true, true);
    const handleAcceptNecessary = () => saveConsent(true, false);
    const handleDecline = () => saveConsent(false, false);

    if (!visible) return null;

    return (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Cookie налаштування">
            <div className={styles.banner}>
                <div className={styles.header}>
                    <span className={styles.icon}>🍪</span>
                    <h2 className={styles.title}>Ми використовуємо cookies</h2>
                </div>

                <p className={styles.description}>
                    Цей застосунок використовує локальне сховище браузера (localStorage) для збереження
                    налаштувань гри та результатів. Дані зберігаються виключно на вашому пристрої та
                    не передаються третім особам. Відповідно до{' '}
                    <strong>GDPR (Regulation EU 2016/679)</strong>, ми запитуємо вашу згоду.
                </p>

                <button
                    className={styles.detailsToggle}
                    onClick={() => setShowDetails(!showDetails)}
                    aria-expanded={showDetails}
                >
                    {showDetails ? '▲ Сховати деталі' : '▼ Детальна інформація'}
                </button>

                {showDetails && (
                    <div className={styles.details}>
                        <div className={styles.cookieRow}>
                            <div className={styles.cookieInfo}>
                                <strong>🔒 Необхідні (завжди активні)</strong>
                                <p>
                                    <code>memory-game-storage</code> — зберігає стан гри, налаштування та
                                    результати. Без цього застосунок не працюватиме коректно.
                                </p>
                                <p>
                                    <code>cookie-consent</code> — зберігає ваш вибір щодо cookies.
                                </p>
                            </div>
                            <span className={styles.badge + ' ' + styles.badgeRequired}>Обов'язкові</span>
                        </div>

                        <div className={styles.cookieRow}>
                            <div className={styles.cookieInfo}>
                                <strong>📊 Аналітичні (опціональні)</strong>
                                <p>
                                    Збір анонімної статистики для покращення ігрового досвіду
                                    (кількість ігор, середній час). Дані не передаються на сервер.
                                </p>
                            </div>
                            <span className={styles.badge + ' ' + styles.badgeOptional}>Опціональні</span>
                        </div>

                        <p className={styles.gdprNote}>
                            Правова підстава: <strong>GDPR Art. 6(1)(f)</strong> — законний інтерес.
                            Детальніше у <a href="./PRIVACY_POLICY.md" target="_blank" rel="noopener noreferrer">Політиці конфіденційності</a>.
                        </p>
                    </div>
                )}

                <div className={styles.actions}>
                    <button
                        className={styles.btnDecline}
                        onClick={handleDecline}
                        aria-label="Відхилити всі cookies"
                    >
                        Відхилити все
                    </button>
                    <button
                        className={styles.btnNecessary}
                        onClick={handleAcceptNecessary}
                        aria-label="Прийняти тільки необхідні cookies"
                    >
                        Тільки необхідні
                    </button>
                    <button
                        className={styles.btnAccept}
                        onClick={handleAcceptAll}
                        aria-label="Прийняти всі cookies"
                    >
                        Прийняти все
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CookieConsent;
