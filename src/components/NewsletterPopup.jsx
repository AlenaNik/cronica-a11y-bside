import { useEffect, useRef, useState } from 'react'
import { asset } from '../data/articles.js'

export default function NewsletterPopup() {
  const [show, setShow] = useState(false)
  const dialogRef = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 6000)
    return () => clearTimeout(t)
  }, [])

  // Mientras el diálogo está abierto: el foco entra en él, Tab no sale de él,
  // Esc lo cierra y al cerrarlo el foco vuelve al elemento que tenía antes.
  useEffect(() => {
    if (!show) return
    const dialog = dialogRef.current
    const returnTo = document.activeElement
    dialog?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setShow(false)
        return
      }
      if (e.key !== 'Tab' || !dialog) return
      const items = dialog.querySelectorAll('button, input')
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      if (returnTo && typeof returnTo.focus === 'function') returnTo.focus()
    }
  }, [show])

  if (!show) return null

  return (
    <div className="popup-overlay">
      <div className="popup" role="dialog" aria-modal="true" aria-labelledby="popup-titulo" aria-describedby="popup-texto" ref={dialogRef} tabIndex={-1}>
        <button type="button" className="popup-close" aria-label="Cerrar" onClick={() => setShow(false)}>×</button>
        <img src={asset('newsletter')} className="popup-img" alt="" />
        <h2 id="popup-titulo" className="popup-title">No te pierdas nada</h2>
        <p id="popup-texto" className="popup-text">Recibe cada mañana las noticias más importantes en tu correo.</p>
        <label className="lbl popup-label" htmlFor="popup-email">Tu email</label>
        <input id="popup-email" type="email" className="popup-input" autoComplete="email" />
        <button type="button" className="popup-btn" onClick={() => setShow(false)}>Quiero recibirla</button>
        <p className="popup-legal">Al suscribirte aceptas la política de privacidad.</p>
      </div>
    </div>
  )
}
