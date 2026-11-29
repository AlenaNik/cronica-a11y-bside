import { asset } from '../data/articles.js'

const cols = {
  'Noticias': ['Portada', 'España', 'Internacional', 'Economía', 'Ciencia', 'Salud'],
  'Opinión': ['Editoriales', 'Columnistas', 'Cartas', 'Tribunas'],
  'Cultura': ['Libros', 'Cine', 'Música', 'Series', 'Arte'],
  'Más': ['Juegos', 'Cocina', 'Podcasts', 'Newsletters', 'Hemeroteca'],
  'Cuenta': ['Suscríbete', 'Mi cuenta', 'Ayuda', 'Edición impresa'],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">La Crónica Diaria</div>
      <div className="footer-cols">
        {Object.entries(cols).map(([title, links]) => (
          <div className="footer-col" key={title}>
            <div className="footer-col-title">{title}</div>
            {links.map((l) => (
              <a href="#" className="footer-link" key={l}>{l}</a>
            ))}
          </div>
        ))}
      </div>
      <div className="footer-social">
        <a href="mailto:redaccion@example.com"><img src={asset('s1')} alt="Correo electrónico de La Crónica Diaria (se abre en una pestaña nueva)" /></a>
        <a href="https://example.com/rss" target="_blank"><img src={asset('s2')} alt="RSS de La Crónica Diaria (se abre en una pestaña nueva)" /></a>
        <a href="https://example.com/instagram" target="_blank"><img src={asset('s3')} alt="Instagram de La Crónica Diaria (se abre en una pestaña nueva)" /></a>
        <a href="https://example.com/video" target="_blank"><img src={asset('s4')} alt="Vídeos de La Crónica Diaria (se abre en una pestaña nueva)" /></a>
      </div>
      <div className="footer-bottom">
        © 2026 La Crónica Diaria (medio ficticio) · <a href="#">Aviso legal</a> · <a href="#">Privacidad</a> · <a href="#">Cookies</a> · <a href="#">Accesibilidad</a> · Para más información, <a href="#">consulta nuestras condiciones de uso</a>.
      </div>
    </footer>
  )
}
