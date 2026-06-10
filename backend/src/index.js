import express from 'express';
import cors from 'cors';
import { initDb } from './db.js';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

let db;

// Ініціалізація бази даних перед запуском сервера
try {
    db = await initDb();
    console.log('База даних SQLite успішно ініціалізована.');
} catch (error) {
    console.error('Помилка ініціалізації бази даних:', error);
    process.exit(1);
}

// ==================== КУРСИ (COURSES) ====================

// GET /courses - отримання курсів разом із кількістю занять для розрахунку прогресу
app.get('/courses', async (req, res) => {
    try {
        const query = `
      SELECT c.*, 
             COUNT(l.id) AS totalLessons,
             SUM(CASE WHEN l.is_completed = 1 THEN 1 ELSE 0 END) AS completedLessons
      FROM courses c
      LEFT JOIN lessons l ON c.id = l.course_id
      GROUP BY c.id
      ORDER BY c.created_at DESC
    `;
        const courses = await db.all(query);
        res.json(courses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /courses - створення нового курсу
app.post('/courses', async (req, res) => {
    const { title, description } = req.body;

    if (!title || title.trim() === '') {
        return res.status(400).json({ error: "Назва курсу є обов'язковою" });
    }

    try {
        const result = await db.run(
            'INSERT INTO courses (title, description) VALUES (?, ?)',
            [title.trim(), description ? description.trim() : '']
        );
        res.status(201).json({ id: result.lastID, title, description });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /courses/:id - видалення курсу (також каскадно видалить всі заняття)
app.delete('/courses/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const course = await db.get('SELECT id FROM courses WHERE id = ?', [id]);
        if (!course) {
            return res.status(404).json({ error: 'Курс не знайдено' });
        }
        await db.run('DELETE FROM courses WHERE id = ?', [id]);
        res.json({ message: 'Курс та його заняття успішно видалено' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// ==================== ЗАНЯТТЯ (LESSONS) ====================

// GET /courses/:courseId/lessons - отримання занять для конкретного курсу
app.get('/courses/:courseId/lessons', async (req, res) => {
    const { courseId } = req.params;
    try {
        const lessons = await db.all(
            'SELECT id, course_id AS courseId, title, is_completed AS isCompleted, created_at AS createdAt FROM lessons WHERE course_id = ? ORDER BY created_at ASC',
            [courseId]
        );

        // Перетворюємо 0/1 з SQLite у булеві значення (true/false) для фронтенду
        const formatted = lessons.map(l => ({
            ...l,
            isCompleted: !!l.isCompleted
        }));

        res.json(formatted);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /courses/:courseId/lessons - створення заняття для курсу
app.post('/courses/:courseId/lessons', async (req, res) => {
    const { courseId } = req.params;
    const { title } = req.body;

    if (!title || title.trim() === '') {
        return res.status(400).json({ error: "Назва заняття є обов'язковою" });
    }

    try {
        const course = await db.get('SELECT id FROM courses WHERE id = ?', [courseId]);
        if (!course) {
            return res.status(404).json({ error: 'Курс не знайдено' });
        }

        const result = await db.run(
            'INSERT INTO lessons (course_id, title, is_completed) VALUES (?, ?, 0)',
            [courseId, title.trim()]
        );

        res.status(201).json({ id: result.lastID, courseId, title, isCompleted: false });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PATCH /lessons/:id - зміна статусу виконання заняття
app.patch('/lessons/:id', async (req, res) => {
    const { id } = req.params;
    const { isCompleted } = req.body;

    if (typeof isCompleted !== 'boolean') {
        return res.status(400).json({ error: 'Поле isCompleted має бути булевого типу (true/false)' });
    }

    try {
        const result = await db.run(
            'UPDATE lessons SET is_completed = ? WHERE id = ?',
            [isCompleted ? 1 : 0, id]
        );

        if (result.changes === 0) {
            return res.status(404).json({ error: 'Заняття не знайдено' });
        }

        res.json({ id, isCompleted });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /lessons/:id - видалення заняття
app.delete('/lessons/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await db.run('DELETE FROM lessons WHERE id = ?', [id]);
        if (result.changes === 0) {
            return res.status(404).json({ error: 'Заняття не знайдено' });
        }
        res.json({ message: 'Заняття успішно видалено' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Бекенд-сервер запущено на http://localhost:${PORT}`);
});