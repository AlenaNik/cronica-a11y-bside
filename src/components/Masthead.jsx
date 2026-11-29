import { asset } from '../data/articles.js'

export default function Masthead() {
  const today = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <div className="masthead">
      <div className="masthead-side masthead-date">
        <div className="date-main">{today}</div>
        <div className="date-sub">Edición impresa de hoy</div>
      </div>
      <a className="masthead-logo" href="#/">La Crónica Diaria</a>
      <div className="masthead-side masthead-weather">
        <img src={asset('sol')} className="weather-icon" alt="" />
        <span className="weather-temp">18°C</span>
        <span className="weather-range">21° / 12°</span>
      </div>
    </div>
  )
}
