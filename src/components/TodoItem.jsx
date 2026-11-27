import { useState } from 'react';

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  function startEditing() {
    setDraft(todo.text);
    setEditing(true);
  }

  function save(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onEdit(todo.id, text);
    setEditing(false);
  }

  return (
    <li className="todo">
      <input
        type="checkbox"
        checked={todo.completed}
        aria-label={`Выполнена: ${todo.text}`}
        onChange={() => onToggle(todo.id)}
      />
      {editing ? (
        <form className="todo-edit" onSubmit={save} onKeyDown={event => {
          if (event.key === 'Escape') setEditing(false);
        }}>
          <input autoFocus aria-label="Текст задачи" value={draft} onChange={event => setDraft(event.target.value)} />
          <button disabled={!draft.trim()}>Сохранить</button>
          <button className="secondary" type="button" onClick={() => setEditing(false)}>Отмена</button>
        </form>
      ) : (
        <>
          <span className={todo.completed ? 'task-text completed' : 'task-text'} onDoubleClick={startEditing}>
            {todo.text}
          </span>
          <button className="secondary" type="button" onClick={startEditing} aria-label={`Изменить: ${todo.text}`}>Изменить</button>
          <button className="secondary" type="button" onClick={() => onDelete(todo.id)} aria-label={`Удалить: ${todo.text}`}>Удалить</button>
        </>
      )}
    </li>
  );
}
