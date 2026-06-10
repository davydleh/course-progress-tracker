import React, { useState } from 'react';

function CourseForm({ onCreate }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onCreate({ title, description });
        setTitle('');
        setDescription('');
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
            <input
                type="text"
                placeholder="Назва курсу (обов'язково)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                style={{ padding: '8px' }}
            />
            <textarea
                placeholder="Опис курсу"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{ padding: '8px', minHeight: '60px' }}
            />
            <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>Додати курс</button>
        </form>
    );
}

export default CourseForm;