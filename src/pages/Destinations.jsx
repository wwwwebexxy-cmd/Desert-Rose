import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { destinations } from '../data/site.js'
import WhatsAppLink from '../components/WhatsAppLink.jsx'

function PlaceCard({ destination, index }) {
  const message = `Hello Desert Rose Transport, I would like to enquire about ${destination.name.toLowerCase()}. My route and travel date are: `
  return (
    <article className="place-card">
      <Link className="place-card-details" to={'/destinations/' + destination.id + '/'} aria-label={'View ' + destination.name + ' details'}>
        <div className="place-image">
          <img src={destination.image} alt={destination.alt} loading="lazy" />
          <span className="place-number">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="place-copy">
          <span className="destination-state"><MapPin size={14} aria-hidden="true" />{destination.state}</span>
          <h3>{destination.name}</h3>
          <p>{destination.description}</p>
          <span className="place-details-link">View details <ArrowRight size={15} aria-hidden="true" /></span>
        </div>
      </Link>
      <WhatsAppLink className="button button-outline-dark place-enquire" message={message}>
        Enquire about {destination.name}
      </WhatsAppLink>
    </article>
  )
}
export default function Destinations() {
  const states = ['Popular enquiries', 'More options']
  const groups = [destinations.slice(0, 3), destinations.slice(3)]
  return (
    <>
      <section className="destinations-hero">
        <img className="destinations-hero-photo" src="/images/desert-rose-options-hero.webp" alt="" aria-hidden="true" />
        <div className="destinations-hero-shade" />
        <div className="container destinations-hero-content">
          <Link to="/" className="back-link"><ArrowLeft size={16} aria-hidden="true" />Back home</Link>
          <span className="eyebrow"><i />DUBAI PASSENGER TRANSPORT</span>
          <h1>Transport options.<br /><em>Made around your trip.</em></h1>
          <p>Browse common enquiry types and share the details of your journey.</p>
          <a className="button button-gold" href="#popular-enquiries">Browse options <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </section>
      <div className="container destination-guide">
        {states.map((state, stateIndex) => {
          const places = groups[stateIndex]
          const sectionId = state.toLowerCase().replaceAll(' ', '-')
          return (
            <section className="destination-state-section" id={sectionId} key={state}>
              <div className="section-heading">
                <div>
                  <span className="eyebrow"><i />0{stateIndex + 1} · {places.length} OPTIONS</span>
                  <h2>{state}<em>.</em></h2>
                </div>
                <p>{stateIndex === 0
                  ? 'Start with the journey type that fits your enquiry.'
                  : 'Share your route, date and passenger count.'}</p>
              </div>
              <div className="places-grid">
                {places.map((destination, index) => <PlaceCard key={destination.id} destination={destination} index={index} />)}
              </div>
            </section>
          )
        })}
      </div>
      <section className="destinations-cta">
        <div className="container destinations-cta-inner">
          <div><span className="eyebrow"><i />READY TO ENQUIRE?</span><h2>Let's discuss<br /><em>your journey.</em></h2></div>
          <Link className="button button-gold" to="/#contact">Contact Desert Rose <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  )
}
