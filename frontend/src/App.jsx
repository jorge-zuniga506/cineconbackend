import { useState, useEffect } from 'react';
import axios from 'axios';
import { Film, Play, Ticket, Calendar, Clock, Star, X, MapPin } from 'lucide-react';
import './App.css';

// Imágenes de placeholder hermosas para las películas
const MOVIE_POSTERS = {
  'Aventura en el Cosmos': 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=1000&auto=format&fit=crop',
  'El Misterio del Faro': 'https://images.unsplash.com/photo-1517488629431-6427e02d7330?q=80&w=1000&auto=format&fit=crop',
  'Risas en Familia': 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1000&auto=format&fit=crop',
  'Terror Nocturno': 'https://images.unsplash.com/photo-1505635552518-3448ff116b3b?q=80&w=1000&auto=format&fit=crop',
  'El Último Samurái Moderno': 'https://images.unsplash.com/photo-1542055990-252f862db200?q=80&w=1000&auto=format&fit=crop',
  'Amor en París': 'https://images.unsplash.com/photo-1502602898657-3e90760b3749?q=80&w=1000&auto=format&fit=crop'
};

const API_URL = 'http://localhost:3000';

function App() {
  const [peliculas, setPeliculas] = useState([]);
  const [funciones, setFunciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [moviesRes, funcRes] = await Promise.all([
          axios.get(`${API_URL}/peliculas`),
          axios.get(`${API_URL}/funciones`)
        ]);
        setPeliculas(moviesRes.data);
        setFunciones(funcRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const openMovieModal = (movie) => {
    setSelectedMovie(movie);
    document.body.style.overflow = 'hidden';
  };

  const closeMovieModal = () => {
    setSelectedMovie(null);
    document.body.style.overflow = 'auto';
  };

  // Filtrar funciones para la película seleccionada
  const movieFunciones = selectedMovie 
    ? funciones.filter(f => f.pelicula === selectedMovie.título)
    : [];

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="logo">
          <Film className="logo-icon" size={32} />
          <span>CineLala</span>
        </div>
        <div className="nav-links">
          <a href="#" className="active">Cartelera</a>
          <a href="#">Estrenos</a>
          <a href="#">Experiencias</a>
          <a href="#">Promociones</a>
        </div>
        <button className="btn-primary">
          <Ticket size={20} />
          Mi Cuenta
        </button>
      </nav>

      {/* Hero */}
      <header className="hero animate-fade-up">
        <div className="hero-bg">
          <img src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop" alt="CineLala Hero" />
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-gradient-bottom"></div>
        
        <div className="hero-content">
          <div className="hero-badge">NUEVA EXPERIENCIA</div>
          <h1 className="hero-title">
            Vive la magia <br />
            <span className="gradient-text-primary">del Cine VIP</span>
          </h1>
          <p className="hero-subtitle">
            Disfruta de los últimos estrenos en salas equipadas con tecnología IMAX, sonido envolvente Dolby Atmos y la comodidad de nuestros asientos reclinables.
          </p>
          <div className="hero-actions">
            <button className="btn-primary btn-large">
              <Play size={24} fill="currentColor" /> Ver Cartelera
            </button>
            <button className="btn-outline">
              Descubrir Cines
            </button>
          </div>
        </div>
      </header>

      {/* Cartelera Section */}
      <main className="container">
        <div className="section-header animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="section-title">En Cartelera</h2>
        </div>

        {loading ? (
          <div className="loader-container">
            <div className="loader"></div>
          </div>
        ) : (
          <div className="movies-grid">
            {peliculas.map((movie, index) => (
              <div 
                key={movie.id_pelicula} 
                className="movie-card animate-fade-up"
                style={{ animationDelay: `${0.1 * index}s` }}
                onClick={() => openMovieModal(movie)}
              >
                <div className="movie-poster-container">
                  <img 
                    src={MOVIE_POSTERS[movie.título] || 'https://via.placeholder.com/400x600?text=CineLala'} 
                    alt={movie.título} 
                    className="movie-poster"
                  />
                  <div className="movie-poster-overlay"></div>
                  <div className="movie-badges-top">
                    <span className="badge primary">{movie.clasificacion_edad}</span>
                    <span className="badge accent">4K HDR</span>
                  </div>
                  
                  <div className="movie-info">
                    <h3 className="movie-title">{movie.título}</h3>
                    <div className="movie-meta">
                      <div className="meta-item">
                        <Clock size={16} />
                        <span>{movie.duración} min</span>
                      </div>
                      <div className="meta-item">
                        <Star size={16} fill="currentColor" />
                        <span>{movie.genero}</span>
                      </div>
                    </div>
                    <div className="movie-action">
                      <button className="btn-card">
                        <Ticket size={18} />
                        Ver Funciones
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Funciones Modal */}
      {selectedMovie && (
        <div className="modal-backdrop" onClick={closeMovieModal}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeMovieModal}>
              <X size={24} />
            </button>
            
            <div className="modal-header">
              <h2 className="modal-title">{selectedMovie.título}</h2>
              <p className="modal-desc">{selectedMovie.descripcion}</p>
            </div>
            
            <div className="modal-body">
              <div className="funciones-header">
                <Calendar size={28} />
                <h4>Horarios Disponibles</h4>
              </div>
              
              {movieFunciones.length > 0 ? (
                <div className="funciones-list">
                  {movieFunciones.map(funcion => (
                    <div key={funcion.id_funcion} className="funcion-item">
                      <div className="funcion-top">
                        <div className="time-box">
                          <span className="time-start">{funcion.hora_inicio.substring(0, 5)}</span>
                          <span className="time-end">/ {funcion.hora_fin.substring(0, 5)}</span>
                        </div>
                        <div className="date-badge">
                          <Calendar size={14} />
                          {new Date(funcion.fecha).toLocaleDateString('es-MX', { day: '2-digit', month: 'short' })}
                        </div>
                      </div>
                      
                      <div className="funcion-mid">
                        <div className="location-info">
                          <span className="sala-name">{funcion.sala}</span>
                          <span className="cine-name">
                            <MapPin size={12} style={{display:'inline', marginRight:'4px'}}/>
                            {funcion.cine}
                          </span>
                        </div>
                        <div className="price-tag">
                          ${parseFloat(funcion.precio).toFixed(2)}
                        </div>
                      </div>
                      
                      <button className="btn-comprar">
                        Comprar Entradas
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="loader-container" style={{minHeight:'100px'}}>
                  <p style={{color:'var(--text-secondary)'}}>No hay funciones programadas para esta película.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="logo">
            <Film className="logo-icon" size={24} />
            <span>CineLala</span>
          </div>
          <div className="footer-links">
            <a href="#">Términos y Condiciones</a>
            <a href="#">Aviso de Privacidad</a>
            <a href="#">Soporte</a>
          </div>
          <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>
            &copy; 2026 CineLala Inc. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
