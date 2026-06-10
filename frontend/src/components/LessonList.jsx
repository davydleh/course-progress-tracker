import React from 'react';

function LessonList({ lessons, onToggle, onDelete }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {lessons.length === 0 ? (
                <p>Занять у цьому курсі поки що немає.</p>
            ) : (
                lessons.map((lesson) => (
                    <div
                        key={lesson.id}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '10px',
                            border: '1px solid #eee',
                            borderRadius: '4px',
                            backgroundColor: lesson.isCompleted ? '#f9f9f9' : '#fff'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <input
                                type="checkbox"
                                checked={lesson.isCompleted}
                                onChange={() => onToggle(lesson.id, lesson.isCompleted)}
                                style={{ transform: 'scale(1.2)', cursor: 'pointer' }}
                            />
                            <span style={{ textDecoration: lesson.isCompleted ? 'line-through' : 'none', color: lesson.isCompleted ? '#888' : '#000' }}>
                                {lesson.title}
                            </span>
                        </div>
                        <button
                            onClick={() => onDelete(lesson.id)}
                            style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer', padding: '5px' }}
                        >
                            Видалити
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default LessonList;