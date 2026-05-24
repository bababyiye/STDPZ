import { fn } from '@storybook/test';
import Board from './Board';

/**
 * ## Board — Комплексний компонент ігрового поля
 *
 * Відображає сітку карток гри «Memory Cards».
 * Автоматично адаптує кількість колонок залежно від розміру набору:
 * - **6–8 пар (12–16 карток)** → 4 колонки
 * - **10 пар (20 карток)** → 5 колонок
 *
 * Складається з набору компонентів `Card`, розташованих у CSS Grid.
 * Делегує обробку кліків через callback `onCardClick(index)`.
 */
export default {
    title: 'Components/Board',
    component: Board,
    tags: ['autodocs'],
    argTypes: {
        cards: {
            control: 'object',
            description: 'Масив об'єктів карток з полями: id, face, isFlipped, isMatched',
        },
        onCardClick: {
            action: 'card clicked',
            description: 'Callback при кліку, отримує індекс картки в масиві',
        },
    },
    parameters: {
        layout: 'padded',
    },
};

/** Генератор масиву тестових карток */
const makeCards = (faces, flippedIndexes = [], matchedIndexes = []) =>
    faces.map((face, i) => ({
        id: `card-${i}`,
        face,
        isFlipped: flippedIndexes.includes(i),
        isMatched: matchedIndexes.includes(i),
    }));

const EMOJIS_6 = ['🐶', '🐶', '🐱', '🐱', '🐸', '🐸', '🦊', '🦊', '🦁', '🦁', '🐯', '🐯'];
const EMOJIS_8 = [...EMOJIS_6, '🐼', '🐼', '🦄', '🦄'];
const EMOJIS_10 = [...EMOJIS_8, '🐨', '🐨', '🐮', '🐮', '🐷', '🐷', '🐙', '🐙', '🦋', '🦋'];

/**
 * ### EasyGame — Легкий рівень (6 пар, 12 карток)
 * Початковий стан гри: всі картки закриті, 4 колонки.
 */
export const EasyGame = {
    args: {
        cards: makeCards(EMOJIS_6),
        onCardClick: fn(),
    },
    name: 'Легкий рівень — 6 пар',
};

/**
 * ### MediumGame — Середній рівень (8 пар, 16 карток)
 * Частина карток перевернута, 2 пари вже знайдено.
 */
export const MediumGame = {
    args: {
        cards: makeCards(EMOJIS_8, [2, 3, 8, 9], [0, 1, 4, 5]),
        onCardClick: fn(),
    },
    name: 'Середній рівень — 8 пар, гра в процесі',
};

/**
 * ### HardGame — Складний рівень (10 пар, 20 карток)
 * 5 колонок, всі картки закриті. Максимальна складність.
 */
export const HardGame = {
    args: {
        cards: makeCards(EMOJIS_10),
        onCardClick: fn(),
    },
    name: 'Складний рівень — 10 пар',
};
