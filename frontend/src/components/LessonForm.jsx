import React, { useState } from 'react';

function LessonForm({ onAdd }) {
    const [title, setTitle] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd({ title, isCompleted: false });
        setTitle('');
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <input
                type="text"
                placeholder="Назва заняття"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                style={{ padding: '8px', flex: 1 }}
            />
            <button type="submit" style={{ padding: '8px 15px', cursor: 'pointer' }}>Додати</button>
        </form>
    );
}

export default LessonForm;