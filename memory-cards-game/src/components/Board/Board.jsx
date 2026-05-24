import React from 'react';
import Card from '../Card/Card';
import styles from './Board.module.css';

/**
 * @module Board
 * @description Компонент ігрового поля для гри «Memory Cards».
 * Відображає сітку карток та автоматично адаптує кількість колонок
 * залежно від загальної кількості карток.
 */

/**
 * @typedef {Object} CardData
 * @property {string} id - Унікальний ідентифікатор картки
 * @property {string|React.ReactNode} face - Вміст лицьової сторони
 * @property {boolean} isFlipped - Чи перевернута картка
 * @property {boolean} isMatched - Чи знайдена пара
 */

/**
 * Компонент ігрового поля — сітка карток.
 *
 * Автоматично визначає кількість колонок:
 * - ≤ 16 карток → 4 колонки
 * - > 16 карток → 5 колонок
 *
 * @component
 * @param {Object} props - Властивості компонента
 * @param {CardData[]} props.cards - Масив об'єктів карток
 * @param {Function} props.onCardClick - Callback при кліку на картку, отримує індекс картки
 *
 * @returns {JSX.Element} Сітка карток
 *
 * @example
 * // Базове використання
 * const cards = [
 *   { id: '1', face: '🐶', isFlipped: false, isMatched: false },
 *   { id: '2', face: '🐱', isFlipped: true, isMatched: false },
 * ];
 *
 * <Board
 *   cards={cards}
 *   onCardClick={(index) => handleCardClick(index)}
 * />
 */
const Board = ({ cards, onCardClick }) => {

    /**
     * Визначає кількість колонок сітки залежно від кількості карток.
     * @returns {number} Кількість колонок (4 або 5)
     */
    const getColumnCount = () => {
        const totalCards = cards.length;
        if (totalCards <= 12) {
            return 4;
        }
        if (totalCards <= 16) {
            return 4;
        }
        return 5;
    };

    const columns = getColumnCount();

    /** Динамічний стиль CSS Grid для адаптивної сітки */
    const boardStyle = {
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
    };

    return (
        <div className={styles.board} style={boardStyle}>
            {cards.map((card, index) => (
                <Card
                    key={card.id}
                    face={card.face}
                    isFlipped={card.isFlipped}
                    isMatched={card.isMatched}
                    onClick={() => onCardClick(index)}
                />
            ))}
        </div>
    );
};

export default Board;
