interface ErrorViewProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorView({ message, onRetry }: ErrorViewProps) {
  return (
    <div className="error-container">
      <div className="error-icon">⚠</div>
      <h3>Произошла ошибка</h3>
      <p className="error-message">{message}</p>
      <button className="retry-button" onClick={onRetry}>
        Повторить запрос
      </button>
    </div>
  );
}
