interface ToastProps {
  message: string;
  type: 'info' | 'success' | 'error';
  isVisible: boolean;
}

export function Toast({ message, type, isVisible }: ToastProps) {
  const typeClass = {
    info: 'toast-info',
    success: 'toast-success',
    error: 'toast-error',
  }[type];

  return (
    <div className={`toast ${typeClass} ${isVisible ? 'show' : ''}`}>
      <i
        className={`bi ${
          type === 'success'
            ? 'bi-check-circle'
            : type === 'error'
            ? 'bi-exclamation-triangle'
            : 'bi-info-circle'
        }`}
      ></i>
      <span>{message}</span>
    </div>
  );
}
