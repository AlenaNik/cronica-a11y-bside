import { useState } from 'react'

export default function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <div className="topbar">
      <div className="topbar-left">
        <button type="button" className="icon-btn" aria-label="Abrir secciones" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <svg width="18" height="18" viewBox="0 0 18 18"><rect y="2" width="18" height="2" fill="#333" /><rect y="8" width="18" height="2" fill="#333" /><rect y="14" width="18" height="2" fill="#333" /></svg>
        </button>
        <button className="icon-btn" aria-label="Buscar" onClick={() => setSearchOpen(!searchOpen)}>
          <svg width="16" height="16" viewBox="0 0 16 16"><circle cx="6.5" cy="6.5" r="5" stroke="#333" strokeWidth="2" fill="none" /><line x1="10.5" y1="10.5" x2="15" y2="15" stroke="#333" strokeWidth="2" /></svg>
        </button>
        {searchOpen && (
          <div className="search-box">
            <input type="text" placeholder="Buscar" aria-label="Buscar en La Crónica Diaria" />
            <button type="button" className="search-go" aria-label="Buscar">IR</button>
          </div>
        )}
        <div className="edition-links">
          <span className="edition active">ESPAÑA</span>
          <span className="edition">AMÉRICA</span>
          <span className="edition">ENGLISH</span>
        </div>
      </div>
      <div className="topbar-right">
        <a className="btn-subscribe" href="#">SUSCRÍBETE POR 0,50 €/SEMANA</a>
        <a className="btn-login" href="#">INICIAR SESIÓN</a>
      </div>

      {menuOpen && (
        <div className="side-menu">
          <button type="button" className="side-menu-close" aria-label="Cerrar secciones" onClick={() => setMenuOpen(false)}>✕</button>
          <div className="side-menu-title">Secciones</div>
          {['Portada', 'España', 'Internacional', 'Economía', 'Opinión', 'Tecnología', 'Ciencia', 'Salud', 'Deportes', 'Cultura', 'Estilo', 'Cocina', 'Juegos'].map((s) => (
            <button type="button" className="side-menu-item" key={s} onClick={() => setMenuOpen(false)}>{s}</button>
          ))}
        </div>
      )}
    </div>
  )
}
