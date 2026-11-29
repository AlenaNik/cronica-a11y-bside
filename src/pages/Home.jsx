import { leadStory, topStories, moreStories, opinion, markets, mostRead, asset } from '../data/articles.js'
import Carousel from '../components/Carousel.jsx'
import EmissionsChart from '../components/EmissionsChart.jsx'

export default function Home() {
  return (
    <div className="home">
      <h1 className="sr-only">Portada de La Crónica Diaria</h1>
      <div className="markets-bar">
        {markets.map((m) => (
          <div className="market" key={m.name}>
            <span className="market-name">{m.name}</span>
            <span className="market-value">{m.value}</span>
            <span className={m.up ? 'market-up' : 'market-down'}><span aria-hidden="true">{m.up ? '▲ ' : '▼ '}</span><span className="sr-only">{m.up ? 'Sube ' : 'Baja '}</span>{m.change}</span>
          </div>
        ))}
      </div>

      <div className="grid-top">
        <div className="lead">
          <div className="live-tag"><span className="live-dot" /> {leadStory.kicker}</div>
          <h2 className="lead-title"><a href={'#/articulo/' + leadStory.id}>{leadStory.title}</a></h2>
          <div className="lead-summary truncate-3">{leadStory.summary}</div>
          <ul className="lead-bullets">
            {leadStory.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <div className="byline">{leadStory.author} · <span className="time">{leadStory.time}</span> · <span className="readtime">{leadStory.readTime}</span></div>
        </div>
        <div className="lead-media">
          <img src={leadStory.image} alt={leadStory.alt} />
          <div className="credit">{leadStory.credit}</div>
          <EmissionsChart />
        </div>
        <div className="side-col">
          <h2 className="section-label">MÁS NOTICIAS</h2>
          {topStories.map((s) => (
            <a className="side-story" key={s.id} href={'#/articulo/' + s.id}>
              <img src={s.image} alt="" />
              <div className="kicker">{s.kicker}</div>
              <h3 className="side-title truncate-2">{s.title}</h3>
              <div className="side-summary truncate-2">{s.summary}</div>
              <div className="meta">{s.time} · {s.readTime}</div>
            </a>
          ))}
        </div>
      </div>

      <div className="rule" />

      <h2 className="tiny-heading">Lo último</h2>
      <div className="grid-more">
        {moreStories.map((s) => (
          <div className="card" key={s.id}>
            <img src={s.image} alt="" />
            <div className="kicker">{s.kicker}</div>
            <h3 className="card-title">{s.title}</h3>
            <div className="meta">{s.time}</div>
            <a className="read-more" href={'#/articulo/' + s.id}>Leer más<span className="sr-only">: {s.title}</span></a>
          </div>
        ))}
      </div>

      <div className="rule" />

      <div className="grid-split">
        <div className="gallery-block">
          <h2 className="block-title">Fotografía</h2>
          <Carousel />
        </div>
        <div className="opinion-block">
          <h2 className="block-title">Opinión</h2>
          {opinion.map((o) => (
            <a className="opinion-item" key={o.id} href={'#/articulo/' + o.id}>
              <img src={o.avatar} className="avatar" alt="" />
              <div>
                <div className="opinion-author">{o.author.toUpperCase()}</div>
                <h3 className="opinion-title">{o.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="rule" />

      <div className="grid-bottom">
        <div className="most-read">
          <h2 className="block-title">Lo más leído</h2>
          <ol>
            {mostRead.map((m, idx) => (
              <li key={idx}><span className="most-read-text">{m}</span></li>
            ))}
          </ol>
        </div>

        <div className="games-promo">
          <img src={asset('juegos')} alt="" />
          <div className="games-overlay">
            <h2 className="games-title">Juegos</h2>
            <div className="games-text">Crucigrama, sudoku y el reto de palabras diario. Pulsa el botón de play para jugar.</div>
            <div className="games-buttons">
              <button type="button" className="game-btn green" aria-label="Jugar">▶</button>
              <button type="button" className="game-btn grey" aria-label="Ayuda de los juegos">?</button>
            </div>
          </div>
        </div>

        <div className="podcast">
          <h2 className="block-title">El podcast de la mañana</h2>
          <img src={asset('podcast')} alt="" />
          <div className="podcast-controls">
            <button className="pc-btn" aria-label="Reproducir episodio"><svg width="14" height="14" viewBox="0 0 14 14"><polygon points="2,1 13,7 2,13" fill="#fff" /></svg></button>
            <div className="pc-progress"><div className="pc-bar" /></div>
            <span className="pc-time">00:00 / 24:13</span>
            <button className="pc-btn small" aria-label="Silenciar sonido"><svg width="12" height="12" viewBox="0 0 12 12"><rect x="1" y="4" width="3" height="4" fill="#fff" /><polygon points="4,4 9,1 9,11 4,8" fill="#fff" /></svg></button>
          </div>
          <div className="podcast-desc">Episodio 214 · Sin transcripción disponible</div>
        </div>
      </div>

      <div className="ad-slot">
        <div className="ad-label">PUBLICIDAD</div>
        <a href="https://example.com" rel="sponsored"><img src={asset('anuncio')} alt="Anuncio de Hoteles Brisa: escapadas junto al mar desde 49 €" /></a>
        <div className="ad-text">¡OFERTA FLASH! -50 % SOLO HOY · Termina en 00:04:59</div>
      </div>
    </div>
  )
}
