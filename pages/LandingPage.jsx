import { useState } from 'react'
import logoUrl from '../src/assets/brand/gatherly-mark.png'
import discoveryLogo from '../src/assets/Photo/discovery-school-logo.webp'
import pamLogo from '../src/assets/Photo/pam-logo.webp'
import regLogo from '../src/assets/Photo/reg-logo.webp'
import undpLogo from '../src/assets/Photo/undp-logo.webp'
import faoLogo from '../src/assets/Photo/fao-logo.webp'
import universityLogo from '../src/assets/Photo/university-of-rwanda-logo.webp'
import '../src/components/landing/GatherlyLandingPage.css'

const photos = {
  hero: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
  delivery: "https://kamutaltd.vercel.app/Photo/Service's%20photo/Delivery%20Services%20photo.jpg",
  wedding: "https://kamutaltd.vercel.app/Photo/Service's%20photo/Wedding%20Catering.jpg",
  waiters: "https://kamutaltd.vercel.app/Photo/Photo's%20Team/WhatsApp%20Image%202025-11-18%20at%2011.18.28_f9dc515c.jpg",
  owner: "https://kamutaltd.vercel.app/Photo/Photo's%20Team/WhatsApp%20Image%202025-11-18%20at%2011.18.42_82541c8f.jpg",
  chef: "https://kamutaltd.vercel.app/Photo/Photo's%20Team/WhatsApp%20Image%202025-11-18%20at%2011.18.42_885f654a.jpg",
  cleaning: "https://kamutaltd.vercel.app/Photo/Photo's%20Team/WhatsApp%20Image%202025-11-18%20at%2011.18.43_9960b09c.jpg",
  party: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
  corporate: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
}

const services = [
  {
    name: 'Delivery Service',
    description:
      'Fresh, delicious meals delivered right to your doorstep. Perfect for corporate events and private gatherings.',
    image: photos.delivery,
  },
  {
    name: 'Wedding Catering',
    description:
      'Make your special day unforgettable with our exquisite wedding catering services.',
    image: photos.wedding,
  },
  {
    name: 'Small Parties',
    description:
      'Perfect catering solutions for intimate gatherings and small celebrations.',
    image: photos.party,
  },
  {
    name: 'Corporate Events',
    description:
      'Professional catering services for business meetings and corporate events.',
    image: photos.corporate,
  },
  {
    name: 'Meeting Catering',
    description:
      'Keep your team energized with our professional meeting catering services.',
    image: photos.party,
  },
  {
    name: 'Fine Dining',
    description:
      'Experience the art of fine dining with our premium catering services.',
    image: photos.party,
  },
]

const team = [
  { name: 'waiters', role: 'Service Staff', image: photos.waiters },
  { name: 'Mind Master', role: 'Owner', image: photos.owner },
  { name: 'Chef', role: 'Head Chef', image: photos.chef },
  { name: 'Cleaning Staff', role: 'Janitorial Team', image: photos.cleaning },
]

const clients = [
  { name: 'Discovery School', image: discoveryLogo },
  { name: 'FAO', image: faoLogo },
  { name: 'PAM', image: pamLogo },
  { name: 'University of Rwanda', image: universityLogo },
  { name: 'REG', image: regLogo },
  { name: 'UNDP', image: undpLogo },
]

const navigation = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['Meet Our Team', '#team'],
  ['About Us', '#about'],
  ['Gallery', '#gallery'],
  ['Contact', '#contact'],
]

function Icon({ name, size = 18 }) {
  const props = {
    'aria-hidden': true,
    fill: 'none',
    height: size,
    stroke: 'currentColor',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeWidth: 2,
    viewBox: '0 0 24 24',
    width: size,
  }

  if (name === 'mail') {
    return (
      <svg {...props}>
        <rect height="16" rx="2" width="20" x="2" y="4" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    )
  }

  if (name === 'phone') {
    return (
      <svg {...props}>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.6 1.7L7.7 9.5a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.7-.6l2.8.5a2 2 0 0 1 1.5 2.8Z" />
      </svg>
    )
  }

  if (name === 'location') {
    return (
      <svg {...props}>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    )
  }

  if (name === 'whatsapp') {
    return (
      <svg {...props}>
        <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7a8.5 8.5 0 1 1 16.3-3.8Z" />
        <path d="M8.2 8.1c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.7c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.3.7-.1l1.6.7c.3.1.4.3.4.5 0 .8-.4 1.5-1.1 1.8-.7.4-1.6.5-3.6-.4-2.5-1.1-4.1-3.8-4.2-4-.1-.2-1-1.3-1-2.5 0-.8.4-1.4.9-1.7Z" />
      </svg>
    )
  }

  if (name === 'menu') {
    return (
      <svg {...props}>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    )
  }

  if (name === 'close') {
    return (
      <svg {...props}>
        <path d="m6 6 12 12M18 6 6 18" />
      </svg>
    )
  }

  if (name === 'instagram') {
    return (
      <svg {...props}>
        <rect height="18" rx="5" width="18" x="3" y="3" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </svg>
    )
  }

  return (
    <svg {...props}>
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  )
}

const socialLinks = [
  { id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61568564767283' },
  { id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/kamuta_ltd?igsh=eGFlYnAzY3hneXVl' },
  { id: 'x', name: 'X', href: 'https://x.com/KamutaLtd?t=mEMRo0_6QsFNGqRvOC84Rw&s=09' },
  { id: 'whatsapp', name: 'WhatsApp', href: 'https://wa.me/qr/CUQINPFSCEHSN1' },
  { id: 'tiktok', name: 'TikTok', href: 'https://www.tiktok.com/@kamuta_ltd?_t=ZM-8sZ9j8wkRmq&_r=1' },
]

// Simple filled social media glyphs, drawn in the current text colour.
function SocialIcon({ name }) {
  const glyphs = {
    facebook: <path d="M13.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3.1Z" />,
    instagram: <path d="M12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1.1-.1-1.4-.1-4.1s0-3 .1-4.1c.1-2.7 1.4-4 4.1-4.1 1.1-.1 1.4-.1 4.1-.1Zm0-1.6c-2.7 0-3.1 0-4.2.1-3.6.2-5.6 2.2-5.8 5.8C2 8.9 2 9.3 2 12s0 3.1.1 4.2c.2 3.6 2.2 5.6 5.8 5.8 1.1.1 1.5.1 4.1.1s3.1 0 4.2-.1c3.6-.2 5.6-2.2 5.8-5.8.1-1.1.1-1.5.1-4.2s0-3.1-.1-4.2c-.2-3.6-2.2-5.6-5.8-5.8C15.1 2 14.7 2 12 2Zm0 4.9a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2Zm0 8.5a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8Zm5.3-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z" />,
    x: <path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.2-8.3L1.9 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />,
    whatsapp: <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.8 9.8 0 1 1 8.3 4.6Zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7a11.8 11.8 0 0 0 5.7 1.4A11.8 11.8 0 0 0 20.4 3.6Z" />,
    tiktok: <path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9.2l-.8-.1a6.3 6.3 0 1 0 6.3 6.3V8.6a7.9 7.9 0 0 0 4.6 1.5V6.7A4.6 4.6 0 0 1 16.6 2Z" />,
  }

  return (
    <svg aria-hidden="true" fill="currentColor" height="20" viewBox="0 0 24 24" width="20">
      {glyphs[name]}
    </svg>
  )
}

function SectionTitle({ title, children }) {
  return (
    <div className="gatherly-section-title">
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  )
}

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  function sendEmail(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = encodeURIComponent(formData.get('subject') || 'Catering inquiry')
    const message = encodeURIComponent(
      `Name: ${formData.get('name')}\nEmail: ${formData.get('email')}\n\n${formData.get('message')}`,
    )
    window.location.href = `mailto:delishkamuta@gmail.com?subject=${subject}&body=${message}`
  }

  return (
    <div className={`gatherly-site${darkMode ? ' is-dark' : ''}`}>
      <header className="gatherly-header">
        <div className="gatherly-header-inner">
          <a className="gatherly-brand" href="#home" aria-label="Gatherly Event home">
            <img src={logoUrl} alt="Gatherly Event logo" />
            <h1>Gatherly Event</h1>
          </a>
          <nav className="gatherly-nav" aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <a href={href} key={label}>
                {label}
              </a>
            ))}
          </nav>
          <a className="gatherly-login-button" href="/login">
            Login
          </a>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close mobile menu' : 'Toggle mobile menu'}
            className="gatherly-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
          </button>
        </div>
        {menuOpen && (
          <nav className="gatherly-mobile-nav" aria-label="Mobile navigation">
            {navigation.map(([label, href]) => (
              <a href={href} key={label} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section
          className="gatherly-hero"
          id="home"
          style={{ '--hero-image': `url("${photos.hero}")` }}
        >
          <div className="gatherly-hero-content">
            <h1>Gatherly Event Catering Services</h1>
            <p className="gatherly-hero-tagline">Quality is our priority</p>
            <p className="gatherly-hero-description">
              Creating unforgettable culinary experiences for your special occasions
            </p>
            <div className="gatherly-hero-actions">
              <a href="mailto:delishkamuta@gmail.com?subject=Catering%20booking">
                <Icon name="mail" size={18} />
                Book via Email
              </a>
              <a
                href="https://wa.me/250788301848?text=Hello%2C%20I%27d%20like%20to%20book%20catering."
                rel="noreferrer"
                target="_blank"
              >
                <Icon name="whatsapp" size={18} />
                Book via WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="gatherly-section gatherly-services" id="services">
          <SectionTitle title="Our Services">
            Discover our range of premium catering solutions
          </SectionTitle>
          <div className="gatherly-services-grid">
            {services.map((service) => (
              <article className="gatherly-service-card" key={service.name}>
                <img loading="lazy" decoding="async" src={service.image} alt={service.name} />
                <div className="gatherly-service-copy">
                  <h2>{service.name}</h2>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="gatherly-section gatherly-team" id="team">
          <SectionTitle title="Meet Our Team">
            The talented people behind Gatherly Event's exceptional services
          </SectionTitle>
          <div className="gatherly-team-grid">
            {team.map((member) => (
              <article className="gatherly-team-card" key={member.name}>
                <img loading="lazy" decoding="async" src={member.image} alt={member.name} />
                <div>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="gatherly-section gatherly-about" id="about">
          <SectionTitle title="About Us">
            Learn more about our story and commitment to excellence
          </SectionTitle>
          <div className="gatherly-about-content">
            <img loading="lazy" decoding="async" src={photos.hero} alt="Our team preparing a meal" />
            <div className="gatherly-about-copy">
              <h3>Our Story</h3>
              <p>
                Founded in 2024, Gatherly Event has been serving Kigali
                with exceptional culinary experiences. Our journey began with a simple
                mission: to provide high-quality, delicious food for every occasion.
              </p>
              <h3>Our Mission</h3>
              <p>
                We are committed to creating memorable dining experiences through our
                passion for food, attention to detail, and dedication to customer
                satisfaction. Our team of professional chefs and staff work tirelessly
                to ensure every event is a success.
              </p>
              <h3>Why Choose Us</h3>
              <ul>
                <li>Experienced and professional team</li>
                <li>Fresh, high-quality ingredients</li>
                <li>Customized menu options</li>
                <li>Exceptional customer service</li>
                <li>Competitive pricing</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="gatherly-clients" id="gallery">
          <SectionTitle title="Our Clients">
            Proud to serve leading organizations across Rwanda
          </SectionTitle>
          <div className="gatherly-client-window">
            <div className="gatherly-client-track">
              {[0, 1, 2].map((repeat) => (
                <div
                  aria-hidden={repeat > 0}
                  className="gatherly-client-set"
                  key={repeat}
                >
                  {clients.map((client) => (
                    <div className="gatherly-client-tile" key={`${repeat}-${client.name}`}>
                      <img loading="lazy" decoding="async" src={client.image} alt={repeat === 0 ? client.name : ''} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="gatherly-section gatherly-contact" id="contact">
          <SectionTitle title="Contact Us">
            Get in touch with us for your next event
          </SectionTitle>
          <div className="gatherly-contact-content">
            <div className="gatherly-contact-info">
              <a
                className="gatherly-info-item"
                href="https://www.google.com/maps/search/?api=1&query=KK61st+Kn5rd+Kigali"
                rel="noreferrer"
                target="_blank"
              >
                <span className="gatherly-info-icon"><Icon name="location" size={23} /></span>
                <span><strong>Location</strong><small>KK61st Kn5rd kigali</small><small>Kigali, Rwanda</small></span>
              </a>
              <div className="gatherly-info-item">
                <span className="gatherly-info-icon"><Icon name="phone" size={21} /></span>
                <span><strong>Phone</strong><a href="tel:+250788301848">+250 788 301 848</a><a href="tel:+250788309472">+250 788 309 472</a></span>
              </div>
              <div className="gatherly-info-item">
                <span className="gatherly-info-icon"><Icon name="mail" size={21} /></span>
                <span><strong>Email</strong><a href="mailto:delishkamuta@gmail.com">delishkamuta@gmail.com</a><a href="mailto:fridamutesi@gmail.com">fridamutesi@gmail.com</a></span>
              </div>
            </div>

            <form className="gatherly-contact-form" onSubmit={sendEmail}>
              <label>
                <span className="gatherly-visually-hidden">Your Name</span>
                <input autoComplete="name" name="name" placeholder="Your Name" required />
              </label>
              <label>
                <span className="gatherly-visually-hidden">Your Email</span>
                <input autoComplete="email" name="email" placeholder="Your Email" required type="email" />
              </label>
              <label>
                <span className="gatherly-visually-hidden">Subject</span>
                <input name="subject" placeholder="Subject" required />
              </label>
              <label>
                <span className="gatherly-visually-hidden">Your Message</span>
                <textarea name="message" placeholder="Your Message" required rows="5" />
              </label>
              <div className="gatherly-contact-actions">
                <button className="gatherly-primary-button" type="submit">
                  <Icon name="mail" size={17} /> Send via Email
                </button>
                <a
                  className="gatherly-primary-button"
                  href="https://wa.me/250788301848?text=Hello%2C%20I%27d%20like%20to%20ask%20about%20catering."
                  rel="noreferrer"
                  target="_blank"
                >
                  <Icon name="whatsapp" size={18} /> Chat on WhatsApp
                </a>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="gatherly-footer">
        <div className="gatherly-footer-grid">
          <div className="gatherly-footer-section">
            <h4>Quick Links</h4>
            <ul>
              {[
                ...navigation.slice(0, 4),
                ['Reviews', '/reviews'],
                ...navigation.slice(4),
              ].map(([label, href]) => (
                <li key={label}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div className="gatherly-footer-section">
            <h4>Contact Information</h4>
            <ul className="gatherly-footer-contact">
              <li><Icon name="mail" size={17} /><a href="mailto:delishkamuta@gmail.com">delishkamuta@gmail.com</a></li>
              <li><Icon name="mail" size={17} /><a href="mailto:fridamutesi@gmail.com">fridamutesi@gmail.com</a></li>
              <li><Icon name="phone" size={17} /><a href="tel:+250788301848">+250 788 301 848</a></li>
              <li><Icon name="phone" size={17} /><a href="tel:+250788309472">+250 788 309 472</a></li>
              <li><Icon name="location" size={17} /><span>Kigali, Rwanda</span></li>
            </ul>
          </div>
          <div className="gatherly-footer-section">
            <h4>Follow Us</h4>
            <ul className="gatherly-social-links">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a aria-label={`Gatherly Event on ${link.name} (opens in a new tab)`} className={`gatherly-social-link is-${link.id}`} href={link.href} rel="noreferrer" target="_blank" title={link.name}>
                    <SocialIcon name={link.id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="gatherly-footer-section">
            <h4>Business Hours</h4>
            <ul className="gatherly-hours">
              <li>Monday - Friday: 8:00 AM - 6:00 PM</li>
              <li>Saturday: 9:00 AM - 5:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
            <button
              aria-pressed={darkMode}
              className="gatherly-theme-toggle"
              onClick={() => setDarkMode((enabled) => !enabled)}
              type="button"
            >
              Dark / Light Mode: <span className="gatherly-toggle-track"><span /></span>
            </button>
          </div>
        </div>
        <p className="gatherly-copyright">
          Copyright © 2015 Gatherly Event. All Rights Reserved. Designed By Michel MUNEZERO
        </p>
      </footer>
    </div>
  )
}

export default LandingPage
