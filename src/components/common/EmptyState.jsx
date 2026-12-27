export default function EmptyState({ message = "Здесь пока пусто.", action }) {
  return <div className="common-state common-empty"><p>{message}</p>{action}</div>;
}
