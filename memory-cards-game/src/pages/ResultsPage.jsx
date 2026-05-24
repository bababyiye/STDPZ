import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/useGameStore';
import styles from './ResultsPage.module.css';

const ResultsPage = () => {
    const navigate = useNavigate();

    const { results, clearResults } = useGameStore();

    const latestResult = results.length > 0 ? results[0] : null;

    const getMessage = () => {
        if (!latestResult) {
            return "Зіграйте свою першу гру!";
        }
        if (latestResult.status === 'won') {
            return `Вітаємо з перемогою! Ви впорались за ${latestResult.moves} ходів.`;
        }
        return `Ви завершили гру достроково. Спробуйте ще раз!`;
    };

    return (
        <div className={styles.resultsContainer}>
            <h1 className={styles.title}>Таблиця Результатів</h1>
            <p className={styles.message}>{getMessage()}</p>

            {results.length > 0 ? (
                <table className={styles.table}>
                    <thead>
                    <tr>
                        <th>Гравець</th>
                        <th>К-ть пар</th>
                        <th>Ходи</th>
                        <th>Час (сек)</th>
                        <th>Статус</th>
                    </tr>
                    </thead>
                    <tbody>
                    {results.map(result => (
                        <tr key={result.id}>
                            <td>{result.playerName}</td>
                            <td>{result.pairsCount}</td>
                            <td>{result.moves}</td>
                            <td>{result.time.toFixed(2)}</td>
                            <td>{result.status === 'won' ? 'Перемога' : 'Програш'}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            ) : (
                <p>Ще немає результатів.</p>
            )}
            <button onClick={() => navigate('/')}>На головну</button>


            {results.length > 0 && (
                <button onClick={clearResults} className={styles.clearButton}>
                    Очистити історію
                </button>
            )}
        </div>
    );
};

export default ResultsPage;