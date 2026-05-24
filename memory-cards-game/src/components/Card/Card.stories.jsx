import Card from './Card';
import styles from './Card.module.css';

/**
 * ## Card — Базовий компонент картки
 *
 * Картка для гри «Memory Cards». Підтримує 3D-анімацію перевертання,
 * стан знайденої пари та блокування кліку для вже відкритих карток.
 *
 * ### Стани картки:
 * - **Закрита** — показує задню сторону (символ `?`)
 * - **Перевернута** — показує лицьову сторону (емодзі)
 * - **Знайдена** — перевернута + напівпрозора з підсвіткою
 */
export default {
    title: 'Components/Card',
    component: Card,
    tags: ['autodocs'],
    argTypes: {
        face: {
            control: 'text',
            description: 'Вміст лицьової сторони картки (емодзі або текст)',
            defaultValue: '🐶',
        },
        isFlipped: {
            control: 'boolean',
            description: 'Чи перевернута картка (показує лицьову сторону)',
        },
        isMatched: {
            control: 'boolean',
            description: 'Чи знайдена пара (картка стає напівпрозорою)',
        },
        onClick: {
            action: 'clicked',
            description: 'Обробник кліку (не спрацьовує якщо картка вже відкрита або знайдена)',
        },
    },
    decorators: [
        (Story) => (
            <div style={{ width: '100px', padding: '16px' }}>
                <Story />
            </div>
        ),
    ],
};

/**
 * ### Default — Закрита картка
 * Базовий стан: задня сторона видима, картка чекає на клік.
 */
export const Default = {
    args: {
        face: '🐶',
        isFlipped: false,
        isMatched: false,
    },
    name: 'Закрита картка',
};

/**
 * ### Flipped — Перевернута картка
 * Картка показує лицьову сторону після кліку гравця.
 */
export const Flipped = {
    args: {
        face: '🐶',
        isFlipped: true,
        isMatched: false,
    },
    name: 'Перевернута картка',
};

/**
 * ### Matched — Знайдена пара
 * Обидві картки пари знайдені: напівпрозорість + зелена підсвітка.
 */
export const Matched = {
    args: {
        face: '🐶',
        isFlipped: true,
        isMatched: true,
    },
    name: 'Знайдена пара',
};
