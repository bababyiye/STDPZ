import { Outlet } from 'react-router-dom';
import './styles/main.css';
import CookieConsent from './components/CookieConsent/CookieConsent';

/**
 * @module App
 * @description Кореневий компонент застосунку Memory Cards Game.
 * Відповідає за рендер поточної сторінки через React Router <Outlet>
 * та відображення GDPR-сумісного cookie банеру.
 */

/**
 * Кореневий компонент застосунку.
 *
 * @component
 * @returns {JSX.Element} Обгортка застосунку з cookie банером
 *
 * @example
 * // Використовується як root у router.jsx
 * { path: '/', element: <App />, children: [...] }
 */
function App() {
    return (
        <div className="app-container">
            <Outlet />
            <CookieConsent />
        </div>
    );
}

export default App;
