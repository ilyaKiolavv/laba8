import { useState } from 'react';

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    onAdd(value);
    setText('');
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label>
        Новая задача
        <input value={text} onChange={event => setText(event.target.value)} placeholder="Например, сдать лабораторную" />
      </label>
      <button disabled={!text.trim()}>Добавить</button>
    </form>
  );
}
