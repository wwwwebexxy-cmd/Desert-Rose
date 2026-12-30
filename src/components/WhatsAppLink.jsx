import { business } from '../data/site.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${business.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}

export default function WhatsAppLink({ children = 'Enquire on WhatsApp', message, className = '', icon = true, ariaLabel }) {
  const enquiry = message || 'Hello Desert Rose Transport, I would like to enquire about passenger transport.'
  return (
    <a className={className} aria-label={ariaLabel} href={buildWhatsAppUrl(enquiry)} target="_blank" rel="noreferrer noopener">
      {children}
      {icon && <WhatsAppIcon size={18} />}
    </a>
  )
}
