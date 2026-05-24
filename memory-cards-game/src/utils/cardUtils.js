// Масив з усіма можливими символами для карток
const ALL_FACES = ['💀', '👻', '🎃', '👽', '👹', '🤡', '🤖', '👾', '🤠', '🦄'];

/**
 * Генерує та перемішує масив карток для гри.
 * @param {number} pairsCount - Кількість пар, яку обрав гравець.
 */
export const generateShuffledCards = (pairsCount) => {
    // 1. Відрізаємо потрібну кількість унікальних символів
    const faces = ALL_FACES.slice(0, pairsCount);

    // 2. Створюємо пари з цих символів
    const pairedCards = faces.concat(faces);

    // 3. Перетворюємо на об'єкти
    const cardObjects = pairedCards.map((face, index) => ({
        id: index,
        face: face,
        isFlipped: false,
        isMatched: false,
    }));

    // 4. Перемішуємо за допомогою алгоритму Фішера-Єйтса
    for (let i = cardObjects.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardObjects[i], cardObjects[j]] = [cardObjects[j], cardObjects[i]];
    }

    return cardObjects;
};