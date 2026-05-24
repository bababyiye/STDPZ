import { useState, useEffect, useCallback } from 'react';
import { generateShuffledCards } from '../utils/cardUtils';

export const useMemoryGame = (pairsCount, onGameWon, onMove) => {
    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [isChecking, setIsChecking] = useState(false);

    const startGame = useCallback(() => {
        setCards(generateShuffledCards(pairsCount));
        setFlippedCards([]);
        setIsChecking(false);
    }, [pairsCount]);

    const handleCardClick = (cardIndex) => {
        if (isChecking || cards[cardIndex].isFlipped || cards[cardIndex].isMatched) {
            return;
        }

        const newCards = [...cards];
        newCards[cardIndex].isFlipped = true;
        setCards(newCards);
        setFlippedCards((prev) => [...prev, cardIndex]);
    };

    useEffect(() => {
        if (flippedCards.length === 2) {
            setIsChecking(true);
            onMove(); // Call the action from the store to increment moves

            const [firstIndex, secondIndex] = flippedCards;
            const firstCard = cards[firstIndex];
            const secondCard = cards[secondIndex];

            setTimeout(() => {
                if (firstCard.face === secondCard.face) {
                    setCards((prevCards) =>
                        prevCards.map((card) =>
                            card.face === firstCard.face ? { ...card, isMatched: true } : card
                        )
                    );
                } else {
                    setCards((prevCards) =>
                        prevCards.map((card, index) =>
                            index === firstIndex || index === secondIndex
                                ? { ...card, isFlipped: false }
                                : card
                        )
                    );
                }
                setFlippedCards([]);
                setIsChecking(false);
            }, 1000);
        }
    }, [flippedCards, cards, onMove]);

    useEffect(() => {
        if (cards.length > 0 && cards.every((card) => card.isMatched)) {
            onGameWon();
        }
    }, [cards, onGameWon]);

    return { cards, startGame, handleCardClick };
};