import React, { useState, useEffect } from 'react';
import '../styles/practices.css';

// ============ КОМПОНЕНТ 1: WindowSizeTracker ============
// Отслеживает размер окна браузера в реальном времени
function WindowSizeTracker() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  // useEffect с пустым массивом зависимостей = выполнится 1 раз при монтировании
  useEffect(() => {
    // Функция-обработчик события resize
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    // Добавляем слушатель события
    window.addEventListener('resize', handleResize);
    
    // Функция очистки - удаляем слушатель при размонтировании
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); // Пустой массив зависимостей

  // Определяем тип экрана
  const getScreenType = () => {
    if (windowSize.width < 768) return 'мобильный';
    if (windowSize.width < 1024) return 'планшет';
    return 'десктоп';
  };

  return (
    <div className="component-box">
      <h3>📏 Отслеживание размера окна</h3>
      <div className="size-info">
        <p><strong>Ширина:</strong> {windowSize.width}px</p>
        <p><strong>Высота:</strong> {windowSize.height}px</p>
        <p><strong>Тип экрана:</strong> {getScreenType()}</p>
      </div>
      <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
        Измените размер окна браузера - значения обновятся автоматически
      </p>
    </div>
  );
}

// ============ КОМПОНЕНТ 2: UserProfile ============
// Загружает данные пользователя с API
function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect для загрузки данных при монтировании компонента
  useEffect(() => {
    // Асинхронная функция для запроса данных
    const fetchUser = async () => {
      try {
        // Сбрасываем состояния
        setLoading(true);
        setError(null);
        
        // Делаем GET запрос к JSONPlaceholder API
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        
        // Проверяем успешность ответа
        if (!response.ok) {
          throw new Error('Не удалось загрузить данные пользователя');
        }
        
        // Парсим JSON и обновляем состояние
        const userData = await response.json();
        setUser(userData);
      } catch (err) {
        // Обрабатываем ошибки
        setError(err.message);
        console.error('Ошибка при загрузке:', err);
      } finally {
        // Выключаем индикатор загрузки в любом случае
        setLoading(false);
      }
    };

    // Вызываем функцию загрузки
    fetchUser();
  }, []); // Пустой массив = загрузка только при первом рендере

  // Состояние загрузки
  if (loading) {
    return (
      <div className="component-box">
        <div className="spinner"></div>
        <p>⏳ Загрузка профиля...</p>
      </div>
    );
  }

  // Состояние ошибки
  if (error) {
    return (
      <div className="component-box error">
        <p>❌ Ошибка: {error}</p>
        <button onClick={() => window.location.reload()} className="btn-primary">
          Попробовать снова
        </button>
      </div>
    );
  }

  // Успешная загрузка данных
  return (
    <div className="component-box">
      <h3>👤 Профиль пользователя (загруженный с API)</h3>
      <div className="user-info">
        <p><strong>Имя:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Телефон:</strong> {user.phone}</p>
        <p><strong>Сайт:</strong> {user.website}</p>
        <p><strong>Компания:</strong> {user.company.name}</p>
      </div>
    </div>
  );
}

// ============ КОМПОНЕНТ 3: ContactForm ============
// Форма с валидацией в реальном времени
function ContactForm() {
  // Состояние для данных формы
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // Состояние для ошибок валидации
  const [errors, setErrors] = useState({});
  
  // Флаг валидности всей формы
  const [isFormValid, setIsFormValid] = useState(false);

  // useEffect для валидации при каждом изменении formData
  useEffect(() => {
    const validateForm = () => {
      const newErrors = {};

      // Валидация имени
      if (!formData.name.trim()) {
        newErrors.name = 'Имя обязательно для заполнения';
      } else if (formData.name.trim().length < 2) {
        newErrors.name = 'Имя должно содержать минимум 2 символа';
      }

      // Валидация email - проверка формата с regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!formData.email) {
        newErrors.email = 'Email обязателен для заполнения';
      } else if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Введите корректный email адрес';
      }

      // Валидация сообщения
      if (!formData.message.trim()) {
        newErrors.message = 'Сообщение обязательно для заполнения';
      } else if (formData.message.trim().length < 10) {
        newErrors.message = 'Сообщение должно содержать минимум 10 символов';
      }

      // Обновляем состояния ошибок и валидности
      setErrors(newErrors);
      setIsFormValid(Object.keys(newErrors).length === 0);
    };

    validateForm();
  }, [formData]); // Зависимость от formData - валидация при каждом изменении

  // Обработчик изменения полей
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      alert('✅ Форма успешно отправлена!\n\nДанные:\n' + JSON.stringify(formData, null, 2));
      
      // Сброс формы
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="component-box form-container">
      <h3>📋 Форма обратной связи</h3>

      {/* Поле имени */}
      <div className="form-group">
        <label htmlFor="name">Имя *</label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={errors.name ? 'error' : ''}
          placeholder="Введите ваше имя"
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      {/* Поле email */}
      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={errors.email ? 'error' : ''}
          placeholder="example@mail.com"
        />
        {errors.email && <span className="error-message">{errors.email}</span>}
      </div>

      {/* Поле телефона (необязательное) */}
      <div className="form-group">
        <label htmlFor="phone">Телефон</label>
        <input
          id="phone"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+7 (999) 999-99-99"
        />
      </div>

      {/* Поле сообщения */}
      <div className="form-group">
        <label htmlFor="message">Сообщение *</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="4"
          className={errors.message ? 'error' : ''}
          placeholder="Введите ваше сообщение..."
        />
        {errors.message && <span className="error-message">{errors.message}</span>}
      </div>

      {/* Кнопка отправки */}
      <button 
        type="submit" 
        disabled={!isFormValid} 
        className={!isFormValid ? 'btn-primary disabled' : 'btn-primary'}
      >
        Отправить сообщение
      </button>

      {/* Подсказка */}
      <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
        ℹ️ Кнопка активна только когда форма заполнена корректно
      </p>
    </form>
  );
}

// ============ ГЛАВНЫЙ КОМПОНЕНТ ПРАКТИКИ 21 ============
function Practice21() {
  return (
    <div className="practice-container">
      <h2>📌 Практика 21: useEffect и контролируемые поля</h2>
      
      <div className="practice-content">
        <WindowSizeTracker />
        <UserProfile />
        <ContactForm />
      </div>
    </div>
  );
}

export default Practice21;
