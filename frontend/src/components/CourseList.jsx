import React from 'react';

function CourseList({ courses, selectedCourse, onSelect, onDelete }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {courses.length === 0 ? (
                <p>Курси відсутні.</p>
            ) : (
                courses.map((course) => {
                    const isSelected = selectedCourse && selectedCourse.id === course.id;

                    // Розрахунок прогресу (якщо бекенд повертає змінні total та completed)
                    const total = course.totalLessons || 0;
                    const completed = course.completedLessons || 0;
                    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

                    return (
                        <div
                            key={course.id}
                            style={{
                                border: isSelected ? '2px solid #007bff' : '1px solid #ccc',
                                borderRadius: '5px',
                                padding: '15px',
                                backgroundColor: isSelected ? '#f0f7ff' : '#fff'
                            }}
                        >
                            <h3 style={{ margin: '0 0 10px 0' }}>{course.title}</h3>
                            <p style={{ margin: '0 0 10px 0', color: '#555', fontSize: '14px' }}>{course.description}</p>

                            {/* Візуалізація прогресу */}
                            <div style={{ marginBottom: '10px' }}>
                                <span style={{ fontSize: '14px', fontWeight: 'bold' }}>Прогрес: {progress}%</span>
                                <div style={{ background: '#eee', borderRadius: '4px', height: '10px', width: '100%', marginTop: '5px', overflow: 'hidden' }}>
                                    <div style={{ background: '#28a745', height: '100%', width: `${progress}%`, transition: 'width 0.3s' }}></div>
                                </div>
                                <small style={{ color: '#777' }}>Завершено занять: {completed} з {total}</small>
                            </div>

                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button
                                    onClick={() => onSelect(course)}
                                    style={{ padding: '5px 10px', cursor: 'pointer' }}
                                >
                                    Переглянути заняття
                                </button>
                                <button
                                    onClick={() => onDelete(course.id)}
                                    style={{ padding: '5px 10px', color: 'red', cursor: 'pointer' }}
                                >
                                    Видалити курс
                                </button>
                            </div>
                        </div>
                    );
                })
            )}
        </div>
    );
}

export default CourseList;