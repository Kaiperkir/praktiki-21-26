import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './styles/App.css';

// Компоненты из практик
import Practice21 from './practices/Practice21';
import Practice22 from './practices/Practice22';
import Practice23 from './practices/Practice23';
import Practice24 from './practices/Practice24';
import Practice25 from './practices/Practice25';
import Practice26 from './practices/Practice26';

function App() {
  const [user] = useState({
    name: 'Перекальский Кирилл',
    group: 'ЭФБО-12-24',
    university: 'МИРЭА'
  });

  return (
    <Router>
      <div className="app">
        {/* Боковое меню с навигацией */}
        <nav className="app-nav">
          <div className="nav-header">
            <h1>🎓 Практики 21-26</h1>
            <p className="user-info">
              {user.name}<br/>
              {user.group}<br/>
              {user.university}
            </p>
          </div>
          
          <ul className="nav-links">
            <li><Link to="/">🏠 Главная</Link></li>
            <li><Link to="/practice21">📌 Практика 21: useEffect</Link></li>
            <li><Link to="/practice22">💾 Практика 22: localStorage</Link></li>
            <li><Link to="/practice23">🛣️ Практика 23: Роутинг</Link></li>
            <li><Link to="/practice24">🌐 Практика 24: API</Link></li>
            <li><Link to="/practice25">📝 Практика 25: Формы</Link></li>
            <li><Link to="/practice26">🎨 Практика 26: Material-UI</Link></li>
          </ul>
        </nav>

        {/* Основной контент */}
        <main className="app-main">
          <Routes>
            <Route path="/practice21" element={<Practice21 />} />
            <Route path="/practice22" element={<Practice22 />} />
            <Route path="/practice23/*" element={<Practice23 />} />
            <Route path="/practice24" element={<Practice24 />} />
            <Route path="/practice25" element={<Practice25 />} />
            <Route path="/practice26" element={<Practice26 />} />
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

// Компонент главной страницы
function Home() {
  return (
    <div className="home">
      <h2>🎓 Добро пожаловать на сайт практик!</h2>
      <p>Это полный рабочий проект всех 6 практик по Frontend и Backend разработке</p>
      
      <div className="practices-overview">
        <div className="practice-card">
          <h3>📌 Практика 21: useEffect</h3>
          <p>Отслеживание размера окна, работа с API, валидация форм</p>
        </div>
        
        <div className="practice-card">
          <h3>💾 Практика 22: localStorage</h3>
          <p>Кастомный хук useLocalStorage, модальные окна, переиспользование компонентов</p>
        </div>
        
        <div className="practice-card">
          <h3>🛣️ Практика 23: React Router</h3>
          <p>Маршрутизация, динамические параметры, защищенные маршруты, авторизация</p>
        </div>
        
        <div className="practice-card">
          <h3>🌐 Практика 24: API</h3>
          <p>Fetch запросы, debounce, обработка ошибок, кастомный хук useApi</p>
        </div>
        
        <div className="practice-card">
          <h3>📝 Практика 25: Формы</h3>
          <p>Валидация в реальном времени, динамические поля, ARIA атрибуты</p>
        </div>
        
        <div className="practice-card">
          <h3>🎨 Практика 26: Material-UI</h3>
          <p>Компоненты Material Design, система дизайна, responsive Grid</p>
        </div>
      </div>

      <div className="info-box">
        <h3>📋 Информация:</h3>
        <p><strong>Студент:</strong> Перекальский Кирилл</p>
        <p><strong>Группа:</strong> ЭФБО-12-24</p>
        <p><strong>ВУЗ:</strong> МИРЭА</p>
        <p><strong>Дисциплина:</strong> Frontend и Backend разработка</p>
      </div>
    </div>
  );
}

export default App;
