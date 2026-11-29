import { useState } from 'react'
import { carousel } from '../data/articles.js'

// El carrusel no avanza solo: la persona elige la foto con las flechas o los puntos
export default function Carousel() {
  const [i, setI] = useState(0)

  const item = carousel[i]
  return (
    <div className="carousel">
      <img src={item.image} alt={item.alt} />
      <div className="carousel-caption">{item.title}</div>
      <button type="button" className="carousel-arrow left" aria-label="Foto anterior" onClick={() => setI((i - 1 + carousel.length) % carousel.length)}>‹</button>
      <button type="button" className="carousel-arrow right" aria-label="Foto siguiente" onClick={() => setI((i + 1) % carousel.length)}>›</button>
      <div className="carousel-dots">
        {carousel.map((c, idx) => (
          <button type="button" key={c.id} className={'dot' + (idx === i ? ' active' : '')} aria-label={'Ver foto ' + (idx + 1)} aria-current={idx === i ? 'true' : undefined} onClick={() => setI(idx)} />
        ))}
      </div>
    </div>
  )
}
