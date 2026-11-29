import { useEffect, useState } from 'react'
import { asset, photo } from '../data/articles.js'

const empty = { nombre: '', apellidos: '', email: '', telefono: '', motivo: '', mensaje: '', dni: '', fecha: '' }

const motivos = ['Enviar una pista', 'Solicitar una corrección', 'Suscripciones', 'Publicidad', 'Otro']
const preferencias = ['Email', 'Teléfono', 'No contactar']

const mensajes = {
  nombre: 'Escribe tu nombre.',
  email: 'Escribe un email válido, por ejemplo nombre@dominio.es.',
  telefono: 'El teléfono debe tener 9 números, sin espacios.',
  dni: 'El documento debe tener 8 números y una letra, por ejemplo 12345678Z.',
  motivo: 'Selecciona un motivo.',
  mensaje: 'El mensaje debe tener al menos 50 caracteres.',
  accept: 'Acepta la política de privacidad para enviar el formulario.',
}

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [accept, setAccept] = useState(false)
  const [contactPref, setContactPref] = useState('')
  const [seconds, setSeconds] = useState(120)

  useEffect(() => {
    const t = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setForm(empty)
          setErrors({})
          return 120
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = () => {
    const e = {}
    if (!form.nombre) e.nombre = true
    if (!form.email || !/^\S+@\S+\.\S+$/.test(form.email)) e.email = true
    if (form.telefono && !/^\d{9}$/.test(form.telefono)) e.telefono = true
    if (!form.motivo) e.motivo = true
    if (form.mensaje.length < 50) e.mensaje = true
    if (!/^\d{8}[A-Z]$/.test(form.dni)) e.dni = true
    if (!accept) e.accept = true
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    submit()
  }

  // Atributos ARIA del error de cada campo: solo existen cuando hay error
  const invalid = (k) => (errors[k] ? 'true' : undefined)
  const describe = (k) => (errors[k] ? 'error-' + k : undefined)

  // Alternativa de audio: lee el código en voz alta (la API del navegador, sin dependencias)
  const speakCode = () => {
    if (!('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance('x, 7, K, p, 2, Q')
    u.lang = 'es-ES'
    window.speechSynthesis.speak(u)
  }

  if (sent) {
    return (
      <div className="contact">
        <div className="contact-ok">✓</div>
      </div>
    )
  }

  const hasErrors = Object.keys(errors).length > 0

  return (
    <div className="contact">
      <h1 className="contact-heading">Contacta con la redacción</h1>
      <div className="contact-intro">
        ¿Tienes una pista, una corrección o una queja? Rellena el formulario. Los campos marcados con * son obligatorios. Tienes un tiempo limitado para completarlo.
      </div>

      <div className="contact-grid">
        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          {hasErrors && <div className="form-error-top">Hay errores en el formulario. Revisa los mensajes debajo de cada campo.</div>}

          <div className="row">
            <div className="field-group">
              <label className="lbl" htmlFor="nombre">Nombre *</label>
              <input id="nombre" className={'field' + (errors.nombre ? ' invalid' : '')} aria-required="true" aria-invalid={invalid('nombre')} aria-describedby={describe('nombre')} value={form.nombre} onChange={set('nombre')} autoComplete="given-name" />
              {errors.nombre && <div id="error-nombre" className="field-error">{mensajes.nombre}</div>}
            </div>
            <div className="field-group">
              <label className="lbl" htmlFor="apellidos">Apellidos</label>
              <input id="apellidos" className="field" value={form.apellidos} onChange={set('apellidos')} autoComplete="family-name" />
            </div>
          </div>

          <div className="field-group">
            <label className="lbl" htmlFor="email">Email *</label>
            <input id="email" type="email" className={'field' + (errors.email ? ' invalid' : '')} aria-required="true" aria-invalid={invalid('email')} aria-describedby={describe('email')} value={form.email} onChange={set('email')} autoComplete="email" />
            {errors.email && <div id="error-email" className="field-error">{mensajes.email}</div>}
          </div>

          <div className="field-group">
            <label className="lbl" htmlFor="telefono">Teléfono</label>
            <input id="telefono" type="tel" className={'field' + (errors.telefono ? ' invalid' : '')} aria-invalid={invalid('telefono')} aria-describedby={describe('telefono')} value={form.telefono} onChange={set('telefono')} autoComplete="tel" />
            {errors.telefono && <div id="error-telefono" className="field-error">{mensajes.telefono}</div>}
          </div>

          <div className="field-group">
            <label className="lbl" htmlFor="dni">Documento *</label>
            <input id="dni" className={'field' + (errors.dni ? ' invalid' : '')} placeholder="12345678Z" aria-required="true" aria-invalid={invalid('dni')} aria-describedby={describe('dni')} value={form.dni} onChange={set('dni')} />
            {errors.dni && <div id="error-dni" className="field-error">{mensajes.dni}</div>}
          </div>

          <div className="field-group">
            <label className="lbl" htmlFor="motivo">Motivo *</label>
            <select id="motivo" className={'field' + (errors.motivo ? ' invalid' : '')} aria-required="true" aria-invalid={invalid('motivo')} aria-describedby={describe('motivo')} value={form.motivo} onChange={set('motivo')}>
              <option value="">Selecciona…</option>
              {motivos.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            {errors.motivo && <div id="error-motivo" className="field-error">{mensajes.motivo}</div>}
          </div>

          <fieldset className="pref-fieldset">
            <legend className="lbl">¿Cómo prefieres que te contactemos?</legend>
            <div className="radios">
              {preferencias.map((o) => (
                <label key={o} className="radio-wrap">
                  <input type="radio" name="pref" value={o} checked={contactPref === o} onChange={() => setContactPref(o)} />
                  {o}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field-group">
            <label className="lbl" htmlFor="fecha">Fecha del suceso</label>
            <input id="fecha" type="text" className="field" value={form.fecha} onChange={set('fecha')} />
          </div>

          <div className="field-group">
            <label className="lbl" htmlFor="mensaje">Mensaje *</label>
            <textarea id="mensaje" className={'field area' + (errors.mensaje ? ' invalid' : '')} aria-required="true" aria-invalid={invalid('mensaje')} aria-describedby={describe('mensaje')} value={form.mensaje} onChange={set('mensaje')} />
            {errors.mensaje && <div id="error-mensaje" className="field-error">{mensajes.mensaje}</div>}
          </div>

          <label className="lbl" htmlFor="codigo">Código de la comprobación</label>
          <div className="captcha">
            <img src={asset('captcha')} alt="Comprobación para evitar envíos automáticos: escribe en el campo Código las letras y números de la imagen, o escúchalos con el botón de audio." />
            <button type="button" className="captcha-audio" onClick={speakCode}>Escuchar el código</button>
            <input id="codigo" className="field small" autoComplete="off" />
            <button type="button" className="captcha-refresh" aria-label="Cambiar el código de la comprobación">↻</button>
          </div>

          <label className="check-row">
            <input type="checkbox" className="accept-check" checked={accept} onChange={() => setAccept(!accept)} aria-required="true" aria-invalid={invalid('accept')} aria-describedby={describe('accept')} />
            <span>He leído y acepto la <a href="#" target="_blank">política de privacidad</a> *</span>
          </label>
          {errors.accept && <div id="error-accept" className="field-error">{mensajes.accept}</div>}

          <div className="form-actions">
            <button type="submit" className="btn-submit">Enviar</button>
            <a href="#" className="form-reset" onClick={(e) => { e.preventDefault(); setForm(empty); setErrors({}) }}>Borrar</a>
          </div>
          <div className="timer">Sesión: {seconds}s</div>
        </form>

        <aside className="contact-aside" aria-label="Datos de la redacción">
          <img src={photo('redaccion', 400, 260)} alt="" />
          <h2 className="aside-title">Nuestra redacción</h2>
          <div className="aside-text">Calle Ficticia, 123 · 46001 Valencia</div>
          <div className="aside-text">Lunes a viernes, de 9 a 18 h</div>
          <figure>
            <img src={asset('mapa-redaccion')} className="aside-map" alt="Mapa de la ubicación de la redacción, en Calle Ficticia, 123, Valencia" />
            <figcaption className="aside-text">Estamos en Calle Ficticia, 123, 46001 Valencia, cerca del río. El edificio tiene la puerta azul.<br /><a href="https://www.google.com/maps/search/?api=1&query=Calle+Ficticia+123+46001+Valencia">Cómo llegar en Google Maps</a></figcaption>
          </figure>
        </aside>
      </div>
    </div>
  )
}
