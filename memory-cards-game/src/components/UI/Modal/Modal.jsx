import React from 'react';
import ReactDOM from 'react-dom';
import styles from './Modal.module.css';

/**
 * @module Modal
 * @description Модальне вікно на основі React Portal.
 * Рендериться поза основним DOM-деревом у елемент #modal-root.
 */

/**
 * Модальне вікно з Portal.
 *
 * @component
 * @param {Object} props
 * @param {boolean} props.isOpen - Чи відображається модалка
 * @param {React.ReactNode} props.children - Вміст модалки
 * @returns {React.Portal|null}
 *
 * @example
 * <Modal isOpen={isGameOver}>
 *   <h2>Гру завершено!</h2>
 *   <button onClick={restart}>Грати знову</button>
 * </Modal>
 */
const Modal = ({ isOpen, children }) => {
    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <>
            <div className={styles.overlay} />
            <div className={styles.modal}>
                {children}
            </div>
        </>,
        document.getElementById('modal-root')
    );
};

export default Modal;
