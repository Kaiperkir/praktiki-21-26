import React, { useState, useEffect, useRef } from 'react';
import useApi from '../hooks/useApi';
import '../styles/practices.css';

// ============ КОМПОНЕНТ 1: UserList ============
// Загрузка и отображение списка пользователей с API
function UserList() {
  // Используем кастомный хук useApi
  const { data: users, loading, error, refetch } = useApi(
    'https://jsonplaceholder.typicode.com/users'
  );

  // Состояние загрузки
  if (loading) {
    return (
      <div className="component-box">
        <div className="spinner"></div>
        <p>⏳ Загрузка пользователей...</p>
      </div>
    );
  }

  // Состояние ошибки
  if (error) {
    return (
      <div className="component-box error">
        <h3>❌ Произошла ошибка</h3>
        <p>{error}</p>
        <button onClick={refetch} className="btn-primary">
          🔄 Попробовать снова
        </button>
      </div>
    );
  }

  // Успешная загрузка
  return (
    <div className="component-box">
      <h3>👥 Список пользователей ({users?.length})</h3>

      <div className="users-grid">
        {users?.slice(0, 5).map(user => (
          <div key={user.id} className="user-card">
            <h4>{user.name}</h4>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Телефон:</strong> {user.phone}</p>
            <p><strong>Город:</strong> {user.address?.city}</p>
          </div>
        ))}
      </div>

      <button onClick={refetch} className="btn-secondary" style={{ marginTop: '15px' }}>
        🔄 Обновить данные
      </button>

      <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
        ℹ️ Данные загружаются с JSONPlaceholder API
      </p>
    </div>
  );
}

// ============ КОМПОНЕНТ 2: ProductSearch ============
// Поиск товаров с debounce оптимизацией
function ProductSearch() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Используем useRef для хранения таймера debounce
  const searchTimeoutRef = useRef(null);
  
  // Используем useRef для хранения AbortController
  const abortControllerRef = useRef(null);

  // Функция поиска товаров
  const searchProducts = async (query) => {
    // Отменяем предыдущий запрос, если он существует
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Создаем новый AbortController для текущего запроса
    abortControllerRef.current = new AbortController();

    try {
      setLoading(true);
      setError(null);

      // Если поиск пустой, очищаем результаты
      if (!query.trim()) {
        setProducts([]);
        setLoading(false);
        return;
      }

      // Делаем запрос к API DummyJSON
      const response = await fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`,
        { signal: abortControllerRef.current.signal }
      );

      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data.products || []);
    } catch (err) {
      // Игнорируем ошибки отмены запроса
      if (err.name !== 'AbortError') {
        setError(err.message);
        console.error('Ошибка при поиске товаров:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  // Обработчик изменения поискового запроса с debounce
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    // Очищаем предыдущий таймер
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Устанавливаем новый таймер с задержкой 500ms (debounce)
    searchTimeoutRef.current = setTimeout(() => {
      searchProducts(value);
    }, 500);
  };

  // Очистка при размонтировании компонента
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return (
    <div className="component-box">
      <h3>🔍 Поиск товаров (с debounce оптимизацией)</h3>

      <div className="search-box">
        <input
          type="text"
          placeholder="Введите название товара (laptop, phone, etc)..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input"
        />
        {loading && <span className="search-loading">⌛ Поиск...</span>}
      </div>

      {error && (
        <div className="error-message">
          ❌ Ошибка: {error}
        </div>
      )}

      <div className="search-results">
        {products.length > 0 ? (
          <>
            <h4>✅ Найдено товаров: {products.length}</h4>
            <div className="products-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <img src={product.thumbnail} alt={product.title} />
                  <h5>{product.title}</h5>
                  <p className="product-price">${product.price}</p>
                  <p className="product-category">{product.category}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          searchTerm.trim() && !loading && (
            <p className="no-results">📭 Товары не найдены</p>
          )
        )}
      </div>

      <p style={{ fontSize: '12px', color: '#999', marginTop: '15px' }}>
        💡 Попробуйте поискать: "laptop", "phone", "headphones"<br/>
        ⚡ Debounce задержка: 500ms (оптимизация количества запросов)
      </p>
    </div>
  );
}

// ============ ГЛАВНЫЙ КОМПОНЕНТ ПРАКТИКИ 24 ============
function Practice24() {
  return (
    <div className="practice-container">
      <h2>🌐 Практика 24: Работа с API</h2>

      <div className="practice-content">
        <UserList />
        <ProductSearch />
      </div>
    </div>
  );
}

export default Practice24;
