import { useState, useEffect, useCallback } from 'react';

// ============ КАСТОМНЫЙ ХУК: useApi ============
// Хук для работы с API запросами
// Использование: const { data, loading, error, refetch } = useApi('https://...');
function useApi(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Функция для выполнения запроса
  const fetchData = useCallback(async (abortController) => {
    try {
      setLoading(true);
      setError(null);

      // Выполняем запрос с сигналом для отмены
      const response = await fetch(url, {
        ...options,
        signal: abortController?.signal
      });

      // Проверяем успешность ответа
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Парсим JSON и сохраняем в состояние
      const result = await response.json();
      setData(result);

    } catch (err) {
      // Игнорируем ошибки отмены запроса (AbortError)
      if (err.name !== 'AbortError') {
        setError(err.message);
        console.error('Ошибка при загрузке данных:', err);
      }
    } finally {
      // Выключаем индикатор загрузки в любом случае
      setLoading(false);
    }
  }, [url, options]);

  // Выполняем запрос при изменении URL
  useEffect(() => {
    const abortController = new AbortController();

    // Выполняем запрос только если URL существует
    if (url) {
      fetchData(abortController);
    }

    // Функция очистки - отменяем запрос при размонтировании
    return () => {
      abortController.abort();
    };
  }, [url, fetchData]);

  // Функция для повторного выполнения запроса
  const refetch = useCallback(() => {
    const abortController = new AbortController();
    fetchData(abortController);
    return () => abortController.abort();
  }, [fetchData]);

  // Возвращаем данные, состояния и функцию для повтора
  return { data, loading, error, refetch };
}

export default useApi;
