import React, { useState, useEffect } from 'react'; // Додаємо useState
import { useNavigate } from 'react-router-dom';
import Board from '../components/Board/Board';
import { useMemoryGame } from '../hooks/useMemoryGame';
import { useGameStore } from '../store/useGameStore';
import styles from './GamePage.module.css';

const GamePage = () => {
    const { settings, moves, gameStatus, finishGame, incrementMoves, quitGame, startTime } = useGameStore();
    const navigate = useNavigate();

    const [elapsedTime, setElapsedTime] = useState(0);

    const { cards, startGame, handleCardClick } = useMemoryGame(settings.pairsCount, finishGame, incrementMoves);

    useEffect(() => {
        if (!settings || !settings.pairsCount) {
            navigate('/');
            return;
        }
        startGame();
    }, [settings, startGame, navigate]);

    useEffect(() => {
        if (gameStatus === 'finished') {
            navigate('/results');
        }
    }, [gameStatus, navigate]);

    useEffect(() => {
        if (gameStatus === 'playing') {
            const timerId = setInterval(() => {
                // Розраховуємо різницю між поточним часом і часом старту
                setElapsedTime(Math.floor((new Date() - startTime) / 1000));
            }, 1000);

            return () => clearInterval(timerId);
        }
    }, [gameStatus, startTime]);

    return (
        <div>
            <h2>Знайдіть пари!</h2>
            <p>Час: {elapsedTime} сек</p>
            <div className={styles.statsContainer}>
                <p>Ходів зроблено: {moves}</p>

            </div>
            <Board cards={cards} onCardClick={handleCardClick} />

            <div className={styles.quitContainer}>
                <button onClick={quitGame}>Завершити достроково</button>
            </div>
        </div>
    );
};

export default GamePage;