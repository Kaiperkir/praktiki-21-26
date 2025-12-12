import React, { useState, useEffect } from 'react';
import '../styles/practices.css';

// ============ КОМПОНЕНТ 1: TechnologyForm ============
// Форма добавления технологии с динамическими полями
function TechnologyForm({ onSave, onCancel, initialData = {} }) {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    category: initialData.category || 'frontend',
    difficulty: initialData.difficulty || 'beginner',
    deadline: initialData.deadline || '',
    resources: initialData.resources || ['']
  });

  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);

  // Валидация формы
  useEffect(() => {
    const validateForm = () => {
      const newErrors = {};

      // Проверка названия
      if (!formData.title.trim()) {
        newErrors.title = 'Название технологии обязательно';
      }

      // Проверка дедлайна (не должен быть в прошлом)
      if (formData.deadline) {
        const deadlineDate = new Date(formData.deadline);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (deadlineDate < today) {
          newErrors.deadline = 'Дедлайн не может быть в прошлом';
        }
      }

      setErrors(newErrors);
      setIsFormValid(Object.keys(newErrors).length === 0);
    };

    validateForm();
  }, [formData]);

  // Обработчик изменения обычных полей
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Обработчик изменения конкретного ресурса в массиве
  const handleResourceChange = (index, value) => {
    const newResources = [...formData.resources];
    newResources[index] = value;
    setFormData(prev => ({
      ...prev,
      resources: newResources
    }));
  };

  // Добавление нового поля ресурса
  const addResourceField = () => {
    setFormData(prev => ({
      ...prev,
      resources: [...prev.resources, '']
    }));
  };

  // Удаление поля ресурса по индексу
  const removeResourceField = (index) => {
    setFormData(prev => ({
      ...prev,
      resources: prev.resources.filter((_, i) => i !== index)
    }));
  };

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      onSave(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="component-box form-container">
      <h3>📝 Форма добавления технологии</h3>

      {/* Поле названия */}
      <div className="form-group">
        <label htmlFor="title">Название *</label>
        <input
          id="title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={errors.title ? 'error' : ''}
          placeholder="React, Vue, Angular..."
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      {/* Поле описания */}
      <div className="form-group">
        <label htmlFor="description">Описание</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          placeholder="Описание технологии..."
        />
      </div>

      {/* Строка с категорией и сложностью */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="category">Категория</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="database">Database</option>
            <option value="ui-library">UI Library</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="difficulty">Сложность</label>
          <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Поле дедлайна */}
      <div className="form-group">
        <label htmlFor="deadline">Дедлайн</label>
        <input
          id="deadline"
          type="date"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
          className={errors.deadline ? 'error' : ''}
        />
        {errors.deadline && <span className="error-message">{errors.deadline}</span>}
      </div>

      {/* Динамические поля ресурсов */}
      <div className="form-group">
        <label>Ресурсы (URL)</label>
        {formData.resources.map((resource, index) => (
          <div key={index} className="resource-field">
            <input
              type="url"
              value={resource}
              onChange={(e) => handleResourceChange(index, e.target.value)}
              placeholder="https://..."
            />
            {formData.resources.length > 1 && (
              <button
                type="button"
                onClick={() => removeResourceField(index)}
                className="btn-danger-small"
              >
                ✕
              </button>
            )}
          </div>
        ))}
        <button type="button" onClick={addResourceField} className="btn-secondary">
          + Добавить ресурс
        </button>
      </div>

      {/* Кнопки действий */}
      <div className="form-actions">
        <button type="submit" disabled={!isFormValid} className="btn-primary">
          Сохранить
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Отмена
        </button>
      </div>
    </form>
  );
}

// ============ КОМПОНЕНТ 2: AccessibleForm ============
// Доступная форма контактов с ARIA атрибутами
function AccessibleForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Функция валидации
  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Имя обязательно для заполнения';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Имя должно содержать минимум 2 символа';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      newErrors.email = 'Email обязателен для заполнения';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Введите корректный email адрес';
    }

    if (!message.trim()) {
      newErrors.message = 'Сообщение обязательно для заполнения';
    } else if (message.trim().length < 10) {
      newErrors.message = 'Сообщение должно содержать минимум 10 символов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Обработчик отправки формы
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);

      // Имитация отправки на сервер
      await new Promise(resolve => setTimeout(resolve, 1500));

      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Очищаем форму
      setName('');
      setEmail('');
      setMessage('');

      // Скрываем сообщение об успехе через 3 секунды
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 3000);
    }
  };

  return (
    <div className="component-box form-container">
      <h3>♿ Доступная форма контактов</h3>

      {/* Область для скринридера - объявляет статус */}
      <div 
        role="status" 
        aria-live="polite" 
        aria-atomic="true"
        style={{ display: 'none' }}
      >
        {isSubmitting && 'Отправка формы...'}
        {submitSuccess && 'Форма успешно отправлена!'}
      </div>

      {/* Визуальное сообщение об успехе */}
      {submitSuccess && (
        <div className="success-message" role="alert">
          ✅ Форма успешно отправлена!
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Поле имени */}
        <div className="form-group">
          <label htmlFor="access-name">
            Ваше имя <span aria-label="обязательное поле">*</span>
          </label>
          <input
            id="access-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={errors.name ? 'error' : ''}
          />
          {errors.name && (
            <span id="name-error" className="error-message" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        {/* Поле email */}
        <div className="form-group">
          <label htmlFor="access-email">
            Email <span aria-label="обязательное поле">*</span>
          </label>
          <input
            id="access-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={errors.email ? 'error' : ''}
          />
          {errors.email && (
            <span id="email-error" className="error-message" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        {/* Поле сообщения */}
        <div className="form-group">
          <label htmlFor="access-message">
            Сообщение <span aria-label="обязательное поле">*</span>
          </label>
          <textarea
            id="access-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="5"
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={errors.message ? 'error' : ''}
          />
          {errors.message && (
            <span id="message-error" className="error-message" role="alert">
              {errors.message}
            </span>
          )}
        </div>

        {/* Кнопка отправки */}
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="btn-primary"
        >
          {isSubmitting ? 'Отправка...' : 'Отправить'}
        </button>
      </form>

      <p style={{ fontSize: '12px', color: '#999', marginTop: '15px' }}>
        ♿ Форма содержит ARIA атрибуты для доступности скринридерами
      </p>
    </div>
  );
}

// ============ ГЛАВНЫЙ КОМПОНЕНТ ПРАКТИКИ 25 ============
function Practice25() {
  const [showForm, setShowForm] = useState(false);

  const handleSave = (data) => {
    console.log('Сохраненные данные:', data);
    alert('✅ Технология успешно добавлена!\n\n' + JSON.stringify(data, null, 2));
    setShowForm(false);
  };

  return (
    <div className="practice-container">
      <h2>📝 Практика 25: Формы и валидация</h2>

      <div className="practice-content">
        {showForm ? (
          <TechnologyForm
            onSave={handleSave}
            onCancel={() => setShowForm(false)}
          />
        ) : (
          <button onClick={() => setShowForm(true)} className="btn-primary">
            ➕ Добавить технологию
          </button>
        )}

        <AccessibleForm />
      </div>
    </div>
  );
}

export default Practice25;
