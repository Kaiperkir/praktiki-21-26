import React, { useState } from 'react';
import { Link, Routes, Route, useParams, useNavigate } from 'react-router-dom';
import '../styles/practices.css';

// ============ КОМПОНЕНТ 1: UserProfile ============
function UserProfile() {
  const { userId } = useParams();

  const users = {
    1: { id: 1, name: 'Анна', role: 'Frontend разработчик', progress: 75 },
    2: { id: 2, name: 'Иван', role: 'Backend разработчик', progress: 60 },
    3: { id: 3, name: 'Мария', role: 'Fullstack разработчик', progress: 85 }
  };

  const user = users[userId];

  if (!user) {
    return (
      <div className="component-box error">
        <h3>❌ Пользователь не найден</h3>
        <p>Пользователь с ID {userId} не существует.</p>
        <Link to="/practice23" className="btn-primary">
          ← Вернуться на главную
        </Link>
      </div>
    );
  }

  return (
    <div className="component-box">
      <h3>👤 Профиль пользователя</h3>
      <div className="user-info">
        <h2 style={{ color: '#1976d2' }}>{user.name}</h2>
        <p><strong>Должность:</strong> {user.role}</p>
        <p><strong>Прогресс:</strong> {user.progress}%</p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${user.progress}%` }}
          ></div>
        </div>
      </div>

      <Link to="/practice23" className="btn-primary" style={{ marginTop: '15px', display: 'inline-block' }}>
        ← Назад к списку
      </Link>
    </div>
  );
}

// ============ КОМПОНЕНТ 2: Login ============
function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === 'admin' && password === 'password') {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('username', username);

      onLogin(username);
      navigate('/practice23');
    } else {
      alert('❌ Неверные данные для входа!\n\nПравильные учетные данные:\nЛогин: admin\nПароль: password');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="component-box form-container">
      <h3>🔐 Вход в систему</h3>

      <div className="form-group">
        <label htmlFor="login-username">Имя пользователя:</label>
        <input
          id="login-username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="admin"
          required
          style={{ fontSize: '14px', padding: '10px' }}
        />
      </div>

      <div className="form-group">
        <label htmlFor="login-password">Пароль:</label>
        <input
          id="login-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
          required
          style={{ fontSize: '14px', padding: '10px' }}
        />
      </div>

      <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px', fontSize: '16px', fontWeight: '600' }}>
        Войти
      </button>

      <p style={{ fontSize: '12px', color: '#666', marginTop: '15px', textAlign: 'center' }}>
        💡 Подсказка: admin / password
      </p>
    </form>
  );
}

// ============ КОМПОНЕНТ 3: ProtectedRoute ============
function ProtectedRoute({ children, isLoggedIn }) {
  if (!isLoggedIn) {
    return (
      <div className="component-box error">
        <h3>🔒 Доступ запрещен</h3>
        <p>Пожалуйста, войдите в систему для доступа к этой странице.</p>
        <Link to="/practice23/login" className="btn-primary" style={{ display: 'inline-block' }}>
          Войти
        </Link>
      </div>
    );
  }

  return children;
}

// ============ КОМПОНЕНТ 4: Practice23Home ============
function Practice23Home({ isLoggedIn, username, onLogout, users }) {
  return (
    <div className="component-box">
      <h3>🏠 Главная страница</h3>

      {isLoggedIn ? (
        <>
          <p style={{ fontSize: '16px', color: '#333' }}>👋 Привет, <strong style={{ color: '#1976d2' }}>{username}</strong>!</p>
          <button
            onClick={onLogout}
            className="btn-danger"
            style={{ marginBottom: '15px', padding: '10px 16px', fontSize: '14px', fontWeight: '600' }}
          >
            Выйти
          </button>

          <h4 style={{ marginTop: '20px', color: '#333', marginBottom: '12px' }}>Список пользователей:</h4>
          <ul className="users-list">
            {users.map((user) => (
              <li key={user.id}>
                <Link
                  to={`/practice23/user/${user.id}`}
                  className="user-link"
                  style={{ color: '#1976d2', fontWeight: '600', textDecoration: 'none', fontSize: '14px' }}
                >
                  👤 {user.name}
                </Link>
              </li>
            ))}
          </ul>

          <p style={{ fontSize: '12px', color: '#999', marginTop: '15px' }}>
            ℹ️ Нажмите на имя пользователя для просмотра профиля
          </p>
        </>
      ) : (
        <>
          <p style={{ color: '#666', fontSize: '14px' }}>Пожалуйста, войдите в систему для продолжения.</p>
          <div style={{
            backgroundColor: '#e3f2fd',
            border: '1px solid #1976d2',
            padding: '12px',
            borderRadius: '4px',
            marginBottom: '16px',
            color: '#1565c0',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            <strong>Учетные данные:</strong><br />
            Логин: <strong>admin</strong><br />
            Пароль: <strong>password</strong>
          </div>
          <Link
            to="/practice23/login"
            className="btn-primary"
            style={{
              display: 'inline-block',
              padding: '10px 16px',
              color: 'white',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '600',
              backgroundColor: '#1976d2',
              borderRadius: '4px',
              cursor: 'pointer',
              border: 'none'
            }}
          >
            Войти
          </Link>
        </>
      )}
    </div>
  );
}

// ============ ГЛАВНЫЙ КОМПОНЕНТ ПРАКТИКИ 23 ============
function Practice23() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem('isLoggedIn') === 'true'
  );
  const [username, setUsername] = useState(
    localStorage.getItem('username') || ''
  );

  const users = [
    { id: 1, name: 'Анна' },
    { id: 2, name: 'Иван' },
    { id: 3, name: 'Мария' }
  ];

  const handleLogin = (user) => {
    setIsLoggedIn(true);
    setUsername(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    setIsLoggedIn(false);
    setUsername('');
  };

  return (
    <div className="practice-container">
      <h2>🛣️ Практика 23: React Router - Маршрутизация</h2>

      <div className="practice-content">
        <Routes>
          <Route
            path="/"
            element={
              <Practice23Home
                isLoggedIn={isLoggedIn}
                username={username}
                onLogout={handleLogout}
                users={users}
              />
            }
          />

          <Route
            path="/login"
            element={<Login onLogin={handleLogin} />}
          />

          <Route
            path="/user/:userId"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <UserProfile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default Practice23;
