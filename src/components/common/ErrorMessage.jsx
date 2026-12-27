export default function ErrorMessage({ message = "Не удалось загрузить данные.", onRetry }) {
  return (
    <div className="common-state common-error" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button className="common-button common-button-primary" type="button" onClick={onRetry}>
          Повторить запрос
        </button>
      )}
    </div>
  );
}
