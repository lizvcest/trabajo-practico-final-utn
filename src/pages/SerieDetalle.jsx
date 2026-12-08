import { useParams } from 'react-router-dom'

function SerieDetalle() {
  // useParams lee los parámetros dinámicos de la URL, por ejemplo el :id de /series/:id
  const { id } = useParams()

  return (
    <section>
      <h1>Detalle de la serie #{id}</h1>
    </section>
  )
}

export default SerieDetalle
