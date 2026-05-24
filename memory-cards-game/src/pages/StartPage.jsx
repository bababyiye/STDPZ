// src/pages/StartPage.jsx
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useGameStore } from '../store/useGameStore';
import styles from './StartPage.module.css';

const StartPage = () => {
    const { settings, startGame } = useGameStore();
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        defaultValues: settings,
    });

    useEffect(() => {
        if (settings) reset(settings);
    }, [settings, reset]);

    const onSubmit = (data) => {
        startGame({ ...data, pairsCount: parseInt(data.pairsCount, 10) });
        navigate('/game');
    };

    return (
        <div>
            <h1>Парні Картки</h1>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                <div className={styles.field}>
                    <label>Ім'я гравця:</label>
                    <input {...register('playerName')} />
                </div>
                <div className={styles.field}>
                    <label>Кількість пар:</label>
                    <select {...register('pairsCount')}>
                        <option value="6">6 пар (легко)</option>
                        <option value="8">8 пар (середньо)</option>
                        <option value="10">10 пар (складно)</option>
                    </select>
                </div>
                <button type="submit">Почати гру</button>
            </form>
        </div>
    );
};
export default StartPage;