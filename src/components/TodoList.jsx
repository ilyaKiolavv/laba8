import TodoItem from './TodoItem.jsx';

export default function TodoList({ todos, onToggle, onEdit, onDelete }) {
  if (!todos.length) return <p className="muted">В этом списке пока нет задач.</p>;

  return (
    <ul className="todos">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  );
}
