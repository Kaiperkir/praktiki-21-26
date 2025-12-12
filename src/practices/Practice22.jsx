import React, { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import Modal from '../components/Modal';
import '../styles/practices.css';

// ============ КОМПОНЕНТ 1: UserSettings ============
function UserSettings() {
  const [username, setUsername] = useLocalStorage('username', 'Гость');
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [notifications, setNotifications] = useLocalStorage('notifications', true);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);

    if (newTheme === 'dark') {
      document.documentElement.style.backgroundColor = '#1a1a1a';
      document.documentElement.style.color = '#ffffff';
    } else {
      document.documentElement.style.backgroundColor = '#f5f5f5';
      document.documentElement.style.color = '#333333';
    }
  };

  return (
    <div className="component-box">
      <h3>⚙️ Настройки пользователя</h3>

      <div className="settings-group">
        <label>Имя пользователя:</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Введите ваше имя"
        />
      </div>

      <div className="settings-group">
        <label>Тема оформления:</label>
        <select
          value={theme}
          onChange={(e) => handleThemeChange(e.target.value)}
          style={{ fontSize: '14px', padding: '8px' }}
        >
          <option value="light">☀️ Светлая</option>
          <option value="dark">🌙 Темная</option>
          <option value="auto">🔄 Авто</option>
        </select>
      </div>

      <div className="settings-group">
        <label>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
          />
          &nbsp;Включить уведомления
        </label>
      </div>

      <div className="current-settings">
        <h4>Текущие настройки:</h4>
        <p>Имя: <strong>{username}</strong></p>
        <p>Тема: <strong>{theme}</strong></p>
        <p>Уведомления: <strong>{notifications ? '✅ Включены' : '❌ Выключены'}</strong></p>
      </div>

      <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
        💾 Все изменения автоматически сохраняются в localStorage. Перезагрузите страницу — данные сохранятся!
      </p>
    </div>
  );
}

// ============ КОМПОНЕНТ 2: SimpleModalExample ============
function SimpleModalExample() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="component-box">
      <h3>🪟 Модальное окно</h3>

      <button
        onClick={() => setIsModalOpen(true)}
        className="btn-primary"
      >
        Открыть модальное окно
      </button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Пример модального окна"
      >
        <p>Это содержимое модального окна.</p>
        <p>Вы можете закрыть его, нажав крестик или кнопку ниже.</p>
        <p>Также можно закрыть, нажав на фон вокруг окна.</p>

        <button
          onClick={() => setIsModalOpen(false)}
          className="btn-primary"
          style={{ marginTop: '15px' }}
        >
          Закрыть модальное окно
        </button>
      </Modal>
    </div>
  );
}

// ============ КОМПОНЕНТ 3: QuickActions ============
function QuickActions() {
  const [savedData, setSavedData] = useState(null);

  const handleExport = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      practices: 'Все практики выполнены',
      status: 'Готово к сдаче'
    };
    setSavedData(data);

    console.log('Экспортированные данные:', data);
    alert('📤 Данные экспортированы!\n\nСм. консоль браузера (F12 -> Console) для деталей');
  };

  return (
    <div className="component-box">
      <h3>⚡ Быстрые действия</h3>

      <div className="action-buttons">
        <button onClick={handleExport} className="btn-success">
          📤 Экспорт данных
        </button>
      </div>

      {savedData && (
        <div className="export-result">
          <p>✅ Экспортировано: {savedData.exportedAt}</p>
          <p>Статус: {savedData.status}</p>
        </div>
      )}

      <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
        ℹ️ Данные экспортируются в JSON формате
      </p>
    </div>
  );
}

// ============ ГЛАВНЫЙ КОМПОНЕНТ ПРАКТИКИ 22 ============
function Practice22() {
  return (
    <div className="practice-container">
      <h2>💾 Практика 22: localStorage и переиспользование компонентов</h2>

      <div className="practice-content">
        <UserSettings />
        <SimpleModalExample />
        <QuickActions />
      </div>
    </div>
  );
}

export default Practice22;
