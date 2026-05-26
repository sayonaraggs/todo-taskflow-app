import { Router } from 'express';
import db from '../db/init';

export const apiRouter = Router();

apiRouter.get('/', (req, res) => {
  try {
    const todos = db.prepare('SELECT * FROM todos').all();
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve todos' });
  }
});

apiRouter.post('/', (req, res) => {
  try {
    const { title, completed } = req.body;
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
    }
    const completedValue = typeof completed === 'boolean' ? completed : false;
    const result = db.prepare(
      'INSERT INTO todos (title, completed) VALUES (?, ?)'
    ).run(title.trim(), completedValue ? 1 : 0);
    const newTodo = db.prepare('SELECT * FROM todos WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

apiRouter.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    const todo: any = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
      return res.status(400).json({ error: 'Title must be a non-empty string' });
    }

    if (completed !== undefined && typeof completed !== 'boolean') {
      return res.status(400).json({ error: 'Completed must be a boolean' });
    }

    const updatedTitle = title !== undefined ? title.trim() : todo.title;
    const updatedCompleted = completed !== undefined ? completed : todo.completed;

    db.prepare(
      'UPDATE todos SET title = ?, completed = ? WHERE id = ?'
    ).run(updatedTitle, updatedCompleted ? 1 : 0, id);

    const updatedTodo = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
    res.status(200).json(updatedTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

apiRouter.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;

    const todo = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    db.prepare('DELETE FROM todos WHERE id = ?').run(id);
    res.status(200).json({ message: 'Todo deleted successfully', id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});
