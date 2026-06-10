import React, { useState, useEffect } from 'react';
import CourseList from './components/CourseList';
import CourseForm from './components/CourseForm';
import LessonList from './components/LessonList';
import LessonForm from './components/LessonForm';

const API_BASE = 'http://localhost:4000';

function App() {
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    // Отримання списку курсів
    const fetchCourses = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE}/courses`);
            if (!response.ok) throw new Error('Не вдалося завантажити курси');
            const data = await response.json();
            setCourses(data);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Отримання занять для вибраного курсу
    const fetchLessons = async (courseId) => {
        try {
            const response = await fetch(`${API_BASE}/courses/${courseId}/lessons`);
            if (!response.ok) throw new Error('Не вдалося завантажити заняття');
            const data = await response.json();
            setLessons(data);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    useEffect(() => {
        if (selectedCourse) {
            fetchLessons(selectedCourse.id);
        } else {
            setLessons([]);
        }
    }, [selectedCourse]);

    // Додавання курсу
    const handleCreateCourse = async (courseData) => {
        try {
            const response = await fetch(`${API_BASE}/courses`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(courseData),
            });
            if (!response.ok) throw new Error('Помилка при створенні курсу');
            fetchCourses();
        } catch (err) {
            setError(err.message);
        }
    };

    // Видалення курсу
    const handleDeleteCourse = async (id) => {
        try {
            const response = await fetch(`${API_BASE}/courses/${id}`, {
                method: 'DELETE',
            });
            if (!response.ok) throw new Error('Помилка при видаленні курсу');
            if (selectedCourse && selectedCourse.id === id) {
                setSelectedCourse(null);
            }
            fetchCourses();
        } catch (err) {
            setError(err.message);
        }
    };

    // Додавання заняття
    const handleAddLesson = async (lessonData) => {
        if (!selectedCourse) return;
        try {
            const response = await fetch(`${API_BASE}/courses/${selectedCourse.id}/lessons`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(lessonData),
            });
            if (!response.ok) throw new Error('Помилка при додаванні заняття');
            fetchLessons(selectedCourse.id);
            fetchCourses(); // Перезавантажуємо курси, щоб оновити відсоток прогресу
        } catch (err) {
            setError(err.message);
        }
    };

    // Зміна статусу виконання заняття
    const handleToggleLesson = async (lessonId, isCompleted) => {
        try {
            const response = await fetch(`${API_BASE}/lessons/${lessonId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isCompleted: !isCompleted }),
            });
            if (!response.ok) throw new Error('Помилка при зміні статусу');
            fetchLessons(selectedCourse.id);
            fetchCourses();
        } catch (err) {
            setError(err.message);
        }
    };

    // Видалення заняття
    const handleDeleteLesson = async (lessonId) => {
        try {
            const response = await fetch(`${API_BASE}/lessons/${lessonId}`, {
                method: 'DELETE',
            });
            if (!response.ok) throw new Error('Помилка при видаленні заняття');
            fetchLessons(selectedCourse.id);
            fetchCourses();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
            <h1>Трекер прогресу курсів</h1>

            {error && <div style={{ color: 'red', marginBottom: '15px' }}>Помилка: {error}</div>}
            {loading && <div>Завантаження...</div>}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '20px' }}>
                <div>
                    <h2>Створити новий курс</h2>
                    <CourseForm onCreate={handleCreateCourse} />

                    <h2>Список курсів</h2>
                    <CourseList
                        courses={courses}
                        selectedCourse={selectedCourse}
                        onSelect={setSelectedCourse}
                        onDelete={handleDeleteCourse}
                    />
                </div>

                <div>
                    {selectedCourse ? (
                        <>
                            <h2>Заняття курсу: {selectedCourse.title}</h2>
                            <LessonForm onAdd={handleAddLesson} />
                            <LessonList
                                lessons={lessons}
                                onToggle={handleToggleLesson}
                                onDelete={handleDeleteLesson}
                            />
                        </>
                    ) : (
                        <p style={{ color: '#666', marginTop: '50px' }}>Оберіть курс зі списку, щоб переглянути його заняття.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;