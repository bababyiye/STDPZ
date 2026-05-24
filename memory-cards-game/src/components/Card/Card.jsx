import React from 'react';
import styles from './Card.module.css';

/**
 * @module Card
 * @description Компонент окремої картки для гри «Memory Cards».
 * Відображає лицьову або задню сторону картки залежно від стану.
 * Підтримує стани: перевернута, знайдена пара, звичайна.
 */

/**
 * Компонент картки гри.
 *
 * @component
 * @param {Object} props - Властивості компонента
 * @param {string|React.ReactNode} props.face - Вміст лицьової сторони картки (емодзі або текст)
 * @param {boolean} props.isFlipped - Чи перевернута картка (показує лицьову сторону)
 * @param {boolean} props.isMatched - Чи знайдена пара для цієї картки
 * @param {Function} props.onClick - Обробник кліку на картку (не викликається якщо картка вже перевернута або знайдена)
 *
 * @returns {JSX.Element} Картка з анімацією перевертання
 *
 * @example
 * // Базове використання
 * <Card
 *   face="🐶"
 *   isFlipped={false}
 *   isMatched={false}
 *   onClick={() => handleCardClick(index)}
 * />
 *
 * @example
 * // Перевернута картка
 * <Card
 *   face="🐱"
 *   isFlipped={true}
 *   isMatched={false}
 *   onClick={() => {}}
 * />
 *
 * @example
 * // Знайдена пара
 * <Card
 *   face="⭐"
 *   isFlipped={true}
 *   isMatched={true}
 *   onClick={() => {}}
 * />
 */
const Card = ({ face, isFlipped, isMatched, onClick }) => {

    const cardClasses = `
    ${styles.card} 
    ${isFlipped ? styles.flipped : ''} 
    ${isMatched ? styles.matched : ''}
  `;

    return (
        <div className={styles['card-container']} onClick={isMatched || isFlipped ? null : onClick}>
            <div className={cardClasses}>
                <div className={`${styles['card-face']} ${styles['card-front']}`}>{face}</div>
                <div className={`${styles['card-face']} ${styles['card-back']}`}>?</div>
            </div>
        </div>
    );
};

export default Card;
