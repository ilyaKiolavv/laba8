import { useEffect, useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoList from './components/TodoList.jsx';

const storageKey = 'laba8-todos';

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    return Array.isArray(saved) ? saved.filter(todo =>
      todo && typeof todo.id === 'string' && typeof todo.text === 'string' && typeof todo.completed === 'boolean'
    ) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [todos, setTodos] = useState(loadTodos);
  const [filter, setFilter] = useState('all');
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(todos));
    } catch {
      setStorageError(true);
    }
  }, [todos]);

  function addTodo(text) {
    const todo = { id: crypto.randomUUID(), text, completed: false };
    setTodos(current => [...current, todo]);
  }

  function toggleTodo(id) {
    setTodos(current => current.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }

  function editTodo(id, text) {
    setTodos(current => current.map(todo => todo.id === id ? { ...todo, text } : todo));
  }

  function deleteTodo(id) {
    setTodos(current => current.filter(todo => todo.id !== id));
  }

  const activeCount = todos.filter(todo => !todo.completed).length;
  const filteredTodos = todos.filter(todo =>
    filter === 'all' || (filter === 'completed' ? todo.completed : !todo.completed)
  );

  return (
    <main>
      <h1>Список задач</h1>
      <TodoForm onAdd={addTodo} />
      {storageError && <p role="alert">Браузер не сохранил задачи. Проверьте доступ к хранилищу.</p>}
      <TodoFilters value={filter} onChange={setFilter} />
      <p className="muted">Активных задач: {activeCount}</p>
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onEdit={editTodo} onDelete={deleteTodo} />
      {activeCount < todos.length && (
        <button type="button" className="secondary" onClick={() => {
          setTodos(current => current.filter(todo => !todo.completed));
        }}>Удалить завершённые</button>
      )}
    </main>
  );
}
