import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CarFront,
  MapPin,
  Route,
} from 'lucide-react'
import { business, destinations, vehicles } from '../data/site.js'
import WhatsAppLink from '../components/WhatsAppLink.jsx'

const heroSlides = [
  {
    id: 'coach', image: '/images/desert-rose-coach.webp',
    alt: 'White passenger coach on a Dubai road',
    eyebrow: 'DUBAI · UAE', title: 'Travel together.',
    emphasis: 'Arrive with ease.',
    description: 'Passenger transport enquiries for groups, teams and planned journeys.',
    place: 'Dubai', region: 'United Arab Emirates',
  },
  {
    id: 'shuttle', image: '/images/desert-rose-shuttle.webp',
    alt: 'White passenger shuttles outside a Dubai building',
    eyebrow: 'SINCE 2006 · DUBAI', title: 'A journey for',
    emphasis: 'every group.',
    description: 'Tell us your route, travel date and passenger count.',
    place: 'Al Qusais', region: 'Dubai, UAE',
  },
  {
    id: 'road', image: '/images/desert-rose-road.webp',
    alt: 'White passenger coach on a UAE highway',
    eyebrow: 'PASSENGER TRANSPORT · UAE', title: 'Your route.',
    emphasis: 'Our conversation.',
    description: 'Ask about transport for a group, event or regular journey.',
    place: 'Dubai', region: 'United Arab Emirates',
  },
]

function DestinationCard({ destination, index }) {
  const message = `Hello Desert Rose Transport, I would like to enquire about ${destination.name.toLowerCase()}. My route and travel date are: `
  return (
    <article className="destination-card">
      <Link to={'/destinations/' + destination.id + '/'} className="destination-card-details" aria-label={'View ' + destination.name + ' details'}>
        <div className="destination-image">
          <img src={destination.homeImage} alt={destination.homeAlt} loading="lazy" />
          <span className="destination-number">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="destination-card-copy">
          <span className="destination-state">{destination.state}</span>
          <h3>{destination.name}</h3>
          <p>{destination.description}</p>
          <span className="destination-detail-link">View details <ArrowRight size={15} aria-hidden="true" /></span>
        </div>
      </Link>
      <WhatsAppLink className="text-link" message={message}>
        Enquire about {destination.name}
      </WhatsAppLink>
    </article>
  )
}

function Hero() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const activeSlide = heroSlides[activeSlideIndex]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const intervalId = window.setInterval(() => {
      setActiveSlideIndex(index => (index + 1) % heroSlides.length)
    }, 3000)
    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
      aria-label="Transport highlights"
      aria-roledescription="carousel"
    >
      <img
        key={activeSlide.id}
        className="hero-photo"
        src={activeSlide.image}
        alt={activeSlide.alt}
        fetchPriority={activeSlideIndex === 0 ? 'high' : 'auto'}
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content container" key={activeSlide.id}>
        <span className="eyebrow hero-eyebrow"><i />{activeSlide.eyebrow}</span>
        <h1 id="hero-title">{activeSlide.title}<br /><em>{activeSlide.emphasis}</em></h1>
        <p>{activeSlide.description}</p>
        <div className="button-row">
          <WhatsAppLink
            className="button button-gold"
            message="Hello Desert Rose Transport, I would like to discuss a passenger transport enquiry."
          >
            Enquire on WhatsApp
          </WhatsAppLink>
          <Link className="button button-outline" to="/destinations/">Explore transport options <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="hero-note"><span className="hero-note-line" /><span>Desert Rose Passengers Transport LLC<br /><strong>Established 2006 · Dubai, UAE</strong></span></div>
      </div>
      <div className="hero-place"><MapPin size={17} aria-hidden="true" /><span>{activeSlide.place}<br /><strong>{activeSlide.region}</strong></span></div>
      <div className="hero-controls" role="group" aria-label="Banner controls">
        <div className="hero-dots" role="group" aria-label="Choose a banner">
          {heroSlides.map((slide, index) => (
            <button
              className={'hero-dot' + (activeSlideIndex === index ? ' is-active' : '')}
              key={slide.id}
              type="button"
              aria-label={'Show banner ' + (index + 1) + ': ' + slide.place}
              aria-current={activeSlideIndex === index ? 'true' : undefined}
              onClick={() => setActiveSlideIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
function AboutSection() {
  return (
    <section id="about" className="about-section section-space">
      <div className="container about-layout">
        <div className="about-visual">
          <img className="about-image-main" src="/images/desert-rose-about-main.webp" alt="Driver checking a passenger minibus before departure" loading="lazy" />
          <div className="about-image-inset">
            <img src="/images/desert-rose-about-inset.webp" alt="Interior seating of a passenger coach" loading="lazy" />
            <span>Dubai · United Arab Emirates</span>
          </div>
          <div className="about-visual-mark"><Route size={25} strokeWidth={1.4} aria-hidden="true" /><span>Since<br />2006</span></div>
        </div>
        <div className="about-copy">
          <span className="eyebrow"><i />ABOUT DESERT ROSE</span>
          <h2>Moving people.<br /><em>Connecting places.</em></h2>
          {business.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <div className="about-signoff"><span>{business.shortName}</span><strong>{business.tagline}</strong></div>
        </div>
      </div>
      <div className="container service-pillars" aria-label="Transport enquiry types">
        <div><BriefcaseBusiness aria-hidden="true" /><span>Staff<br /><strong>transport enquiries</strong></span></div>
        <div><CarFront aria-hidden="true" /><span>Group<br /><strong>travel enquiries</strong></span></div>
        <div><Route aria-hidden="true" /><span>Custom<br /><strong>route enquiries</strong></span></div>
      </div>
    </section>
  )
}

function DestinationsSection() {
  return (
    <section id="destinations" className="destinations-section section-space">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><i />TRANSPORT ENQUIRIES</span>
            <h2>Tell us where<br /><em>you need to go.</em></h2>
          </div>
          <div className="section-heading-side">
            <p>Browse common journey types, then share your route and group size with us.</p>
            <Link to="/destinations/" className="text-link">View transport options <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="destinations-grid">
          {destinations.map((destination, index) => <DestinationCard key={destination.id} destination={destination} index={index} />)}
        </div>
        <div className="destination-footnote"><span>Based in Dubai</span><span className="footnote-dot" /><span>Established 2006</span><Link to="/destinations/">See all options <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
      </div>
    </section>
  )
}

function FleetSection() {
  return (
    <section id="fleet" className="fleet-section section-space">
      <div className="container">
        <div className="section-heading fleet-heading">
          <div>
            <span className="eyebrow"><i />GROUP SIZES</span>
            <h2>Travel plans<br /><em>for your group.</em></h2>
          </div>
          <div className="section-heading-side">
            <p>Tell us how many passengers are travelling. We will discuss suitable options.</p>
          </div>
        </div>
        <div className="fleet-grid">
          {vehicles.map((vehicle, index) => {
            const message = `Hello Desert Rose Transport, I would like to enquire about transport for ${vehicle.name.toLowerCase()}. My trip details are: `
            return (
              <article className="vehicle-card" key={vehicle.id}>
                <div className="vehicle-image">
                  <img src={vehicle.image} alt={vehicle.alt} loading="lazy" />
                  <span className="vehicle-index">0{index + 1}</span>
                </div>
                <div className="vehicle-card-copy">
                  <span className="vehicle-type">PASSENGER TRANSPORT ENQUIRY</span>
                  <h3>{vehicle.name}</h3>
                  <p>{vehicle.description}</p>
                  <ul className="vehicle-features">
                    {vehicle.features.map(feature => <li key={feature}>{feature}</li>)}
                  </ul>
                  <WhatsAppLink className="text-link" message={message}>Ask about transport</WhatsAppLink>
                </div>
              </article>
            )
          })}
        </div>
        <p className="fleet-note">Images are illustrative. Vehicle type and availability are confirmed when you enquire.</p>
      </div>
    </section>
  )
}

const travelQuestions = [
  {
    question: 'Where is Desert Rose based?',
    answer: 'Office 407, Jasem Mohammed Darwish Building, Al Qusais Industrial Area 4, Dubai.',
  },
  {
    question: 'When was the company established?',
    answer: 'Desert Rose Passengers Transport LLC was established in 2006.',
  },
  {
    question: 'What details should I send?',
    answer: 'Send your route, date, pickup time and passenger count. We will discuss transport options.',
  },
  {
    question: 'How can I contact you?',
    answer: 'WhatsApp or call +971 50 920 0722. You can also call +971 4 358 4116 or email us.',
  },
]

function TravelQuestions() {
  return (
    <section className="travel-questions section-space" aria-labelledby="travel-questions-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><i />QUICK ANSWERS</span>
            <h2 id="travel-questions-title">Good to know<br /><em>before you enquire.</em></h2>
          </div>
          <div className="section-heading-side">
            <p>Our location, contact details and the information we need for an enquiry.</p>
            <Link className="text-link" to="/destinations/">Transport options <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="travel-questions-grid">
          {travelQuestions.map(({ question, answer }) => (
            <article className="travel-question" key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="contact-section section-space">
      <div className="container contact-panel">
        <div className="contact-copy">
          <span className="eyebrow"><i />CONTACT DESERT ROSE</span>
          <h2>Where can we<br /><em>take your group?</em></h2>
          <p>Send your route, travel date and passenger count for a transport enquiry.</p>
          <WhatsAppLink
            className="button button-gold"
            message="Hello Desert Rose Transport, I would like to make a passenger transport enquiry."
          >
            Start a WhatsApp enquiry
          </WhatsAppLink>
        </div>
        <div className="contact-address">
          <span className="contact-icon"><MapPin size={24} aria-hidden="true" /></span>
          <span className="eyebrow">VISIT OR CONTACT US</span>
          <h3>{business.shortName}</h3>
          <p>{business.address}</p>
          <span className="contact-divider" />
          <a className="address-caption" href={business.mapUrl} target="_blank" rel="noreferrer noopener"><MapPin size={17} />Find the office on Google Maps</a>
          <a className="address-caption" href={`tel:${business.mobile}`}>Mobile: +971 50 920 0722</a>
          <a className="address-caption" href={`tel:${business.landline}`}>Office: +971 4 358 4116</a>
          <a className="address-caption" href={`mailto:${business.emails[0]}`}>{business.emails[0]}</a>
          <a className="address-caption" href={`mailto:${business.emails[1]}`}>{business.emails[1]}</a>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <DestinationsSection />
      <FleetSection />
      <TravelQuestions />
      <ContactSection />
    </>
  )
}
