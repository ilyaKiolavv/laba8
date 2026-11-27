const filters = [
  { id: 'all', label: 'Все' },
  { id: 'active', label: 'Активные' },
  { id: 'completed', label: 'Выполненные' },
];

export default function TodoFilters({ value, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Фильтр задач">
      {filters.map(filter => (
        <button
          type="button"
          className="secondary"
          key={filter.id}
          aria-pressed={value === filter.id}
          onClick={() => onChange(filter.id)}
        >{filter.label}</button>
      ))}
    </div>
  );
}
