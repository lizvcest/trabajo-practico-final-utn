import { useParams } from 'react-router-dom'

// El mismo formulario sirve para crear y para editar:
// si la URL trae un :id estamos editando, si no, creando.
function SerieForm() {
  const { id } = useParams()
  const esEdicion = Boolean(id)

  return (
    <section>
      <h1>{esEdicion ? 'Editar serie' : 'Agregar serie'}</h1>
    </section>
  )
}

export default SerieForm
