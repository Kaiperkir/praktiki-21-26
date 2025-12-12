import React from 'react';
import '../styles/Modal.css';

// ============ ПЕРЕИСПОЛЬЗУЕМЫЙ КОМПОНЕНТ: Modal ============
// Модальное окно, которое можно использовать в разных компонентах
// Использование:
// <Modal
//   isOpen={isOpen}
//   onClose={handleClose}
//   title="Заголовок"
// >
//   Содержимое модального окна
// </Modal>

function Modal({ isOpen, onClose, title, children }) {
  // Если модалка закрыта - не показываем ничего
  if (!isOpen) {
    return null;
  }

  // Функция для закрытия модалки при клике на фон
  const handleBackgroundClick = (event) => {
    // Проверяем, что клик был на фон, а не на модальное окно
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="modal-background" 
      onClick={handleBackgroundClick}
      role="presentation"
    >
      <div className="modal-window" role="dialog" aria-labelledby="modal-title">
        {/* Шапка модалки с заголовком и кнопкой закрытия */}
        <div className="modal-header">
          <h2 id="modal-title">{title}</h2>
          <button 
            className="close-button" 
            onClick={onClose}
            aria-label="Закрыть модальное окно"
          >
            ×
          </button>
        </div>

        {/* Основное содержимое модалки */}
        <div className="modal-content">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;
