import React, { useState } from 'react';
import '../styles/practices.css';

// ============ КОМПОНЕНТ 1: SimpleTechCard ============
// Карточка технологии с Material-UI стилизацией
function SimpleTechCard({ technology, onStatusChange }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#4caf50'; // зелёный
      case 'in-progress': return '#ff9800'; // оранжевый
      default: return '#999'; // серый
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return '✅ Завершено';
      case 'in-progress': return '⏳ В процессе';
      default: return '❌ Не начато';
    }
  };

  return (
    <div style={{
      maxWidth: '345px',
      margin: '16px',
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      transition: 'transform 0.2s, box-shadow 0.2s'
    }}>
      <h4 style={{ margin: '0 0 12px 0', color: '#333' }}>
        {technology.title}
      </h4>

      <p style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>
        {technology.description}
      </p>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <span style={{
          display: 'inline-block',
          padding: '4px 8px',
          border: '1px solid #999',
          borderRadius: '16px',
          fontSize: '12px',
          color: '#333'
        }}>
          {technology.category}
        </span>

        <span style={{
          display: 'inline-block',
          padding: '4px 8px',
          borderRadius: '16px',
          fontSize: '12px',
          color: 'white',
          backgroundColor: getStatusColor(technology.status)
        }}>
          {getStatusText(technology.status)}
        </span>
      </div>

      <div style={{ display: 'flex', gap: '8px' }}>
        {technology.status !== 'completed' && (
          <button
            onClick={() => onStatusChange(technology.id, 'completed')}
            style={{
              flex: 1,
              padding: '8px 12px',
              backgroundColor: '#1976d2',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: '600'
            }}
          >
            Завершить
          </button>
        )}

        <button
          onClick={() => onStatusChange(technology.id,
            technology.status === 'in-progress' ? 'not-started' : 'in-progress'
          )}
          style={{
            flex: 1,
            padding: '8px 12px',
            backgroundColor: 'transparent',
            color: '#1976d2',
            border: '1px solid #1976d2',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: '600'
          }}
        >
          {technology.status === 'in-progress' ? 'Приостановить' : 'Начать'}
        </button>
      </div>
    </div>
  );
}

// ============ ГЛАВНЫЙ КОМПОНЕНТ ПРАКТИКИ 26 ============
function Practice26() {
  const [technologies, setTechnologies] = useState([
    { id: 1, title: 'React', description: 'JavaScript библиотека', category: 'frontend', status: 'completed' },
    { id: 2, title: 'Node.js', description: 'Runtime для JavaScript', category: 'backend', status: 'in-progress' },
    { id: 3, title: 'PostgreSQL', description: 'Реляционная БД', category: 'database', status: 'not-started' },
    { id: 4, title: 'Material-UI', description: 'UI библиотека', category: 'ui-library', status: 'completed' },
    { id: 5, title: 'Vue.js', description: 'JavaScript фреймворк', category: 'frontend', status: 'not-started' }
  ]);

  const [tabValue, setTabValue] = useState(0);

  const handleStatusChange = (id, newStatus) => {
    setTechnologies(prev =>
      prev.map(tech =>
        tech.id === id ? { ...tech, status: newStatus } : tech
      )
    );
  };

  const stats = {
    total: technologies.length,
    completed: technologies.filter(t => t.status === 'completed').length,
    inProgress: technologies.filter(t => t.status === 'in-progress').length,
    notStarted: technologies.filter(t => t.status === 'not-started').length
  };

  const completionPercentage = Math.round((stats.completed / stats.total) * 100);

  return (
    <div className="practice-container">
      <h2>🎨 Практика 26: Material-UI</h2>

      <div className="practice-content">
        {/* Вкладки */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid #e0e0e0',
          marginBottom: '20px'
        }}>
          <button
            onClick={() => setTabValue(0)}
            style={{
              padding: '12px 16px',
              border: 'none',
              backgroundColor: tabValue === 0 ? '#1976d2' : 'transparent',
              color: tabValue === 0 ? 'white' : '#666',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600'
            }}
          >
            📊 Обзор
          </button>
          <button
            onClick={() => setTabValue(1)}
            style={{
              padding: '12px 16px',
              border: 'none',
              backgroundColor: tabValue === 1 ? '#1976d2' : 'transparent',
              color: tabValue === 1 ? 'white' : '#666',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600'
            }}
          >
            📈 Статистика
          </button>
        </div>

        {/* Содержимое первой вкладки */}
        {tabValue === 0 && (
          <div>
            {/* Прогресс-бар */}
            <div className="component-box" style={{ marginBottom: '20px' }}>
              <h3>Общий прогресс</h3>
              <h2 style={{ fontSize: '32px', margin: '10px 0' }}>
                {completionPercentage}%
              </h2>
              <div style={{
                width: '100%',
                height: '8px',
                backgroundColor: '#f0f0f0',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  backgroundColor: '#4caf50',
                  width: `${completionPercentage}%`,
                  transition: 'width 0.3s ease'
                }}></div>
              </div>
            </div>

            {/* Сетка карточек */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '16px'
            }}>
              {technologies.map(tech => (
                <SimpleTechCard
                  key={tech.id}
                  technology={tech}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          </div>
        )}

        {/* Содержимое второй вкладки */}
        {tabValue === 1 && (
          <div>
            <div className="component-box" style={{ marginBottom: '20px' }}>
              <h3>📊 Общая информация</h3>
              <p>Всего технологий: <strong>{stats.total}</strong></p>
              <p>✅ Завершено: <strong>{stats.completed}</strong></p>
              <p>⏳ В процессе: <strong>{stats.inProgress}</strong></p>
              <p>❌ Не начато: <strong>{stats.notStarted}</strong></p>
              <p style={{ marginTop: '12px' }}>
                Процент выполнения: <strong>{completionPercentage}%</strong>
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '20px'
            }}>
              {/* Недавно добавленные */}
              <div className="component-box">
                <h3>🆕 Недавно добавленные</h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {technologies.slice(0, 3).map((tech) => (
                    <li key={tech.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
                      <strong>{tech.title}</strong><br/>
                      <span style={{ fontSize: '12px', color: '#999' }}>
                        {tech.category}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* По категориям */}
              <div className="component-box">
                <h3>📂 По категориям</h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {['frontend', 'backend', 'database', 'ui-library', 'other'].map(category => {
                    const count = technologies.filter(t => t.category === category).length;
                    return count > 0 ? (
                      <li key={category} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
                        <strong>{category}</strong><br/>
                        <span style={{ fontSize: '12px', color: '#999' }}>
                          {count} технологий
                        </span>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Practice26;
