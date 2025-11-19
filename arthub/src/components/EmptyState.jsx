export default function EmptyState({ title = 'No items', hint = 'Try creating one!' }) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p>{hint}</p>
    </div>
  );
}
