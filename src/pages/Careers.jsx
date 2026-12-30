import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, FileText, Upload } from 'lucide-react'
import { business } from '../data/site.js'
import { buildWhatsAppUrl } from '../components/WhatsAppLink.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'

const cvFilePattern = /\.(pdf|doc|docx)$/i

export default function Careers() {
  const cvInputRef = useRef(null)
  const [cvName, setCvName] = useState('')
  const [canShareCv, setCanShareCv] = useState(false)
  const [applicationMessage, setApplicationMessage] = useState('')
  const [whatsappUrl, setWhatsappUrl] = useState('')
  const [feedback, setFeedback] = useState('')
  const [hasError, setHasError] = useState(false)

  function handleCvChange(event) {
    const file = event.target.files?.[0]
    setCvName(file?.name || '')
    setCanShareCv(Boolean(file && navigator.canShare?.({ files: [file] })))
    setApplicationMessage('')
    setWhatsappUrl('')
    setFeedback('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const file = cvInputRef.current?.files?.[0]

    if (!file || !cvFilePattern.test(file.name)) {
      setHasError(true)
      setFeedback('Choose a PDF, DOC or DOCX CV file.')
      cvInputRef.current?.focus()
      return
    }

    const values = new FormData(form)
    const name = String(values.get('name') || '').trim()
    const phone = String(values.get('phone') || '').trim()
    const role = String(values.get('role') || '').trim()
    const email = String(values.get('email') || '').trim()
    const note = String(values.get('note') || '').trim()
    if (!name || !phone || !role) {
      setHasError(true)
      setFeedback('Enter your name, phone number and role of interest.')
      return
    }
    const message = [
      'Hello Desert Rose Transport, I would like to apply for a career opportunity.',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Role of interest: ${role}`,
      ...(email ? [`Email: ${email}`] : []),
      ...(note ? [`Message: ${note}`] : []),
      `CV file: ${file.name} (I will attach it in WhatsApp.)`,
    ].join('\n')

    const url = buildWhatsAppUrl(message)
    setApplicationMessage(message)
    setWhatsappUrl(url)
    setHasError(false)
    setFeedback(`Continue in WhatsApp and attach ${file.name} before sending.`)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  async function handleShareCv() {
    const file = cvInputRef.current?.files?.[0]
    if (!file || !navigator.canShare?.({ files: [file] })) return
    try {
      await navigator.share({
        files: [file],
        title: 'CV for Desert Rose Transport',
        text: `${applicationMessage}\n\nSend to Desert Rose: ${business.whatsapp}`,
      })
    } catch (error) {
      if (error.name !== 'AbortError') {
        setHasError(true)
        setFeedback('Could not share the file. Attach your CV directly in the WhatsApp chat.')
      }
    }
  }

  return (
    <>
      <section className="careers-hero">
        <img src="/images/desert-rose-careers-hero.webp" alt="" aria-hidden="true" />
        <div className="careers-hero-shade" aria-hidden="true" />
        <div className="container careers-hero-content">
          <Link to="/" className="back-link"><ArrowLeft size={16} aria-hidden="true" />Back home</Link>
          <span className="eyebrow"><i />CAREERS AT DESERT ROSE</span>
          <h1>Interested in<br /><em>joining our team?</em></h1>
          <p>Tell us about yourself and send your CV through WhatsApp.</p>
        </div>
      </section>

      <section className="careers-section section-space" aria-labelledby="careers-title">
        <div className="container careers-layout">
          <div className="careers-intro">
            <span className="eyebrow"><i />CAREER ENQUIRY</span>
            <h2 id="careers-title">Share your<br /><em>experience.</em></h2>
            <p>Complete the short form to prepare your application message. WhatsApp will open to our number.</p>
            <div className="careers-steps" aria-label="How to send your CV">
              <div><span>01</span><p>Enter your details and choose your CV.</p></div>
              <div><span>02</span><p>Open the Desert Rose WhatsApp chat.</p></div>
              <div><span>03</span><p>Attach your CV in the chat and send it.</p></div>
            </div>
          </div>

          <form className="careers-form" onSubmit={handleSubmit} onChange={() => { setApplicationMessage(''); setWhatsappUrl(''); setFeedback('') }}>
            <div className="careers-form-heading">
              <FileText size={26} strokeWidth={1.6} aria-hidden="true" />
              <div><span className="eyebrow">SEND YOUR CV</span><h2>Application details</h2></div>
            </div>
            <div className="careers-fields">
              <label>Full name *
                <input name="name" type="text" autoComplete="name" placeholder="Your full name" required />
              </label>
              <label>Phone number *
                <input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" required />
              </label>
              <label>Role of interest *
                <input name="role" type="text" placeholder="e.g. Driver, operations" required />
              </label>
              <label>Email address
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              </label>
              <label className="careers-field-wide">Short message
                <textarea name="note" rows="3" placeholder="Tell us briefly about your experience" />
              </label>
              <div className="careers-field-wide careers-cv-field">
                <label htmlFor="careers-cv">Your CV *</label>
                <div className="careers-file-control">
                  <Upload size={22} aria-hidden="true" />
                  <input id="careers-cv" ref={cvInputRef} name="cv" type="file" accept=".pdf,.doc,.docx" onChange={handleCvChange} required />
                </div>
                <span className="careers-file-name" aria-live="polite">{cvName || 'Choose a PDF, DOC or DOCX file'}</span>
              </div>
            </div>
            <p className="careers-file-note">Your CV stays on your device. Attach the selected file in WhatsApp before sending your application.</p>
            <button className="button button-gold careers-submit" type="submit">Continue to WhatsApp <WhatsAppIcon size={18} /></button>
            {feedback && <p className={hasError ? 'careers-feedback is-error' : 'careers-feedback'} role={hasError ? 'alert' : 'status'}>{feedback}</p>}
            {whatsappUrl && <a className="text-link careers-open-again" href={whatsappUrl} target="_blank" rel="noreferrer noopener">Open WhatsApp again <ArrowRight size={16} aria-hidden="true" /></a>}
            {applicationMessage && canShareCv && (
              <div className="careers-share">
                <p>On a supported phone, you can also share the selected CV file. Choose WhatsApp and the Desert Rose chat in the share menu.</p>
                <button className="text-link" type="button" onClick={handleShareCv}>Share selected CV <ArrowRight size={16} aria-hidden="true" /></button>
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  )
}
