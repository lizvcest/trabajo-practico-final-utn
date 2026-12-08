function ErrorMessage({ mensaje = 'Ocurrió un error inesperado.' }) {
  return (
    <div className="error-message" role="alert">
      <p>{mensaje}</p>
    </div>
  )
}

export default ErrorMessage
