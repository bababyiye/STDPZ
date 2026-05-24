import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import StartPage from './pages/StartPage';
import GamePage from './pages/GamePage';
import ResultsPage from './pages/ResultsPage';

//роутер, який визначає, який компонент показувати для якої URL-адреси
export const router = createBrowserRouter([
    {
        path: '/',        // Головний шлях
        element: <App />, // Кореневий компонент-оболонка
        children: [       // Дочірні маршрути, які будуть рендеритись всередині App
            {
                index: true, // Це сторінка за замовчуванням для шляху '/'
                element: <StartPage />,
            },
            {
                path: 'game', // Шлях /game
                element: <GamePage />,
            },
            {
                path: 'results', // Шлях /results
                element: <ResultsPage />,
            },
        ],
    },
]);