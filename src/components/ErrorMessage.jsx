export default function ErrorMessage({ mensaje, onReintentar }) {
  return (
    <div className="estado estado--error" role="alert">
      <p>{mensaje}</p>
      {onReintentar && (
        <button type="button" className="btn" onClick={onReintentar}>
          Reintentar
        </button>
      )}
    </div>
  );
}
