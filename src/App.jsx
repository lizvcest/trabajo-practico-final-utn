import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Series from './pages/Series.jsx'
import SerieDetalle from './pages/SerieDetalle.jsx'
import SerieForm from './pages/SerieForm.jsx'
import Contacto from './pages/Contacto.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <BrowserRouter>
      {/* Navbar y Footer quedan fuera de <Routes>: se muestran en todas las páginas */}
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/series" element={<Series />} />
          {/* "/series/nueva" va antes que "/series/:id" por claridad (React Router igual prioriza la ruta fija) */}
          <Route path="/series/nueva" element={<SerieForm />} />
          <Route path="/series/:id" element={<SerieDetalle />} />
          <Route path="/series/:id/editar" element={<SerieForm />} />
          <Route path="/contacto" element={<Contacto />} />
          {/* Cualquier otra URL */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  )
}

export default App
