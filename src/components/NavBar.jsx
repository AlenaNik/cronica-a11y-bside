import { Fragment, useState } from 'react'
import { photo } from '../data/articles.js'

const promoImages = {
  'España': 'alquiler', 'Internacional': 'cumbre', 'Economía': 'startup', 'Opinión': 'teatro', 'Tecnología': 'startup',
  'Ciencia': 'sequia', 'Cultura': 'museo', 'Deportes': 'futbol', 'Estilo': 'galeria3', 'Juegos': 'juegos',
}

const sections = {
  'España': ['Política', 'Sociedad', 'Comunidades', 'Tribunales'],
  'Internacional': ['Europa', 'América', 'Asia', 'Oriente Medio', 'África'],
  'Economía': ['Mercados', 'Empresas', 'Vivienda', 'Mis derechos'],
  'Opinión': ['Editoriales', 'Columnas', 'Cartas al director'],
  'Tecnología': ['Inteligencia artificial', 'Gadgets', 'Ciberseguridad'],
  'Ciencia': ['Clima', 'Espacio', 'Biología'],
  'Cultura': ['Libros', 'Cine', 'Música', 'Arte'],
  'Deportes': ['Fútbol', 'Baloncesto', 'Tenis', 'Motor'],
  'Estilo': ['Moda', 'Viajes', 'Cocina'],
  'Juegos': ['Crucigrama', 'Sudoku', 'Palabras'],
}

const names = Object.keys(sections)

export default function NavBar() {
  // Sección desplegada (o null). Se abre con el ratón (al pasar) o con el teclado (Intro/Espacio).
  const [open, setOpen] = useState(null)

  // Si el foco sale de la barra de navegación, se cierra el menú
  const onBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null)
  }

  // Esc cierra el menú desplegado
  const onKeyDown = (e) => {
    if (e.key === 'Escape') setOpen(null)
  }

  const menuId = (name) => 'menu-' + names.indexOf(name)

  return (
    <nav className="navbar" aria-label="Secciones" onMouseLeave={() => setOpen(null)} onBlur={onBlur} onKeyDown={onKeyDown}>
      <div className="navbar-inner">
        {/* El panel de cada sección va justo después de su botón, para que Tab siga el orden lógico */}
        {names.map((name) => (
          <Fragment key={name}>
            <button
              type="button"
              className="nav-item"
              aria-expanded={open === name}
              aria-controls={open === name ? menuId(name) : undefined}
              onMouseEnter={() => setOpen(name)}
              onClick={() => setOpen(open === name ? null : name)}
            >
              {name}
              <span className="nav-caret" aria-hidden="true">▾</span>
            </button>
            {open === name && (
              <div className="mega-menu" id={menuId(name)}>
                <div className="mega-col">
                  <div className="mega-title">{name}</div>
                  {sections[name].map((s) => (
                    <a className="mega-link" key={s} href="#">{s}</a>
                  ))}
                </div>
                <div className="mega-col mega-promo">
                  <img src={photo(promoImages[name], 280, 160)} alt="" />
                  <div className="mega-promo-text">Lo más destacado de {name} esta semana</div>
                </div>
              </div>
            )}
          </Fragment>
        ))}
        <a className="nav-item nav-contact" href="#/contacto">Contacto</a>
      </div>
    </nav>
  )
}
