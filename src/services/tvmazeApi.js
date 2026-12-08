// Funciones para consumir la API pública de TVMaze.
// Todavía no se usan desde las páginas: se van a conectar en la próxima etapa.

const BASE_URL = 'https://api.tvmaze.com'

// Función auxiliar: hace el fetch y lanza un error si la respuesta no es OK
async function pedir(ruta) {
  const respuesta = await fetch(`${BASE_URL}${ruta}`)
  if (!respuesta.ok) {
    throw new Error(`Error ${respuesta.status} al consultar TVMaze`)
  }
  return respuesta.json()
}

// Listado paginado de series (cada página trae hasta 250)
export function obtenerSeries(pagina = 0) {
  return pedir(`/shows?page=${pagina}`)
}

// Detalle de una serie por su id
export function obtenerSeriePorId(id) {
  return pedir(`/shows/${id}`)
}

// Búsqueda de series por nombre
export function buscarSeries(texto) {
  return pedir(`/search/shows?q=${encodeURIComponent(texto)}`)
}
