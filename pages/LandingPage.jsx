import { useState } from 'react'
import discoveryLogo from '../src/assets/Photo/Discovery School logo.jpg'
import pamLogo from '../src/assets/Photo/LOGO-PAM-300x151.jpg'
import regLogo from '../src/assets/Photo/REG LOGO.png'
import undpLogo from '../src/assets/Photo/UNDP LOGO.png'
import faoLogo from '../src/assets/Photo/logo FAO.png'
import universityLogo from '../src/assets/Photo/portrait_ur_logo.jpg'
import '../src/components/landing/KamutaLandingPage.css'

const photos = {
  logo: 'https://kamutaltd.vercel.app/Photo/KAMUTA%20LTD%20%20LOGO.png',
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

function SectionTitle({ title, children }) {
  return (
    <div className="kamuta-section-title">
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
    <div className={`kamuta-site${darkMode ? ' is-dark' : ''}`}>
      <header className="kamuta-header">
        <div className="kamuta-header-inner">
          <a className="kamuta-brand" href="#home" aria-label="Kamuta Ltd home">
            <img src={photos.logo} alt="Kamuta Ltd's Logo" />
            <h1>KAMUTA LTD</h1>
          </a>
          <nav className="kamuta-nav" aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <a href={href} key={label}>
                {label}
              </a>
            ))}
          </nav>
          <a className="kamuta-login-button" href="/login">
            Login
          </a>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close mobile menu' : 'Toggle mobile menu'}
            className="kamuta-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
          </button>
        </div>
        {menuOpen && (
          <nav className="kamuta-mobile-nav" aria-label="Mobile navigation">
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
          className="kamuta-hero"
          id="home"
          style={{ '--hero-image': `url("${photos.hero}")` }}
        >
          <div className="kamuta-hero-content">
            <h1>Delish Kamuta Catering Services</h1>
            <p className="kamuta-hero-tagline">Quality is our priority</p>
            <p className="kamuta-hero-description">
              Creating unforgettable culinary experiences for your special occasions
            </p>
            <div className="kamuta-hero-actions">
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

        <section className="kamuta-section kamuta-services" id="services">
          <SectionTitle title="Our Services">
            Discover our range of premium catering solutions
          </SectionTitle>
          <div className="kamuta-services-grid">
            {services.map((service) => (
              <article className="kamuta-service-card" key={service.name}>
                <img src={service.image} alt={service.name} />
                <div className="kamuta-service-copy">
                  <h2>{service.name}</h2>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="kamuta-section kamuta-team" id="team">
          <SectionTitle title="Meet Our Team">
            The talented people behind Kamuta Ltd's exceptional services
          </SectionTitle>
          <div className="kamuta-team-grid">
            {team.map((member) => (
              <article className="kamuta-team-card" key={member.name}>
                <img src={member.image} alt={member.name} />
                <div>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="kamuta-section kamuta-about" id="about">
          <SectionTitle title="About Us">
            Learn more about our story and commitment to excellence
          </SectionTitle>
          <div className="kamuta-about-content">
            <img src={photos.hero} alt="Our team preparing a meal" />
            <div className="kamuta-about-copy">
              <h3>Our Story</h3>
              <p>
                Founded in 2024, Kamuta Ltd's Catering Services has been serving Kigali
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

        <section className="kamuta-clients" id="gallery">
          <SectionTitle title="Our Clients">
            Proud to serve leading organizations across Rwanda
          </SectionTitle>
          <div className="kamuta-client-window">
            <div className="kamuta-client-track">
              {[0, 1, 2].map((repeat) => (
                <div
                  aria-hidden={repeat > 0}
                  className="kamuta-client-set"
                  key={repeat}
                >
                  {clients.map((client) => (
                    <div className="kamuta-client-tile" key={`${repeat}-${client.name}`}>
                      <img src={client.image} alt={repeat === 0 ? client.name : ''} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="kamuta-section kamuta-contact" id="contact">
          <SectionTitle title="Contact Us">
            Get in touch with us for your next event
          </SectionTitle>
          <div className="kamuta-contact-content">
            <div className="kamuta-contact-info">
              <a
                className="kamuta-info-item"
                href="https://www.google.com/maps/search/?api=1&query=KK61st+Kn5rd+Kigali"
                rel="noreferrer"
                target="_blank"
              >
                <span className="kamuta-info-icon"><Icon name="location" size={23} /></span>
                <span><strong>Location</strong><small>KK61st Kn5rd kigali</small><small>Kigali, Rwanda</small></span>
              </a>
              <div className="kamuta-info-item">
                <span className="kamuta-info-icon"><Icon name="phone" size={21} /></span>
                <span><strong>Phone</strong><a href="tel:+250788301848">+250 788 301 848</a><a href="tel:+250788309472">+250 788 309 472</a></span>
              </div>
              <div className="kamuta-info-item">
                <span className="kamuta-info-icon"><Icon name="mail" size={21} /></span>
                <span><strong>Email</strong><a href="mailto:delishkamuta@gmail.com">delishkamuta@gmail.com</a><a href="mailto:fridamutesi@gmail.com">fridamutesi@gmail.com</a></span>
              </div>
            </div>

            <form className="kamuta-contact-form" onSubmit={sendEmail}>
              <label>
                <span className="kamuta-visually-hidden">Your Name</span>
                <input autoComplete="name" name="name" placeholder="Your Name" required />
              </label>
              <label>
                <span className="kamuta-visually-hidden">Your Email</span>
                <input autoComplete="email" name="email" placeholder="Your Email" required type="email" />
              </label>
              <label>
                <span className="kamuta-visually-hidden">Subject</span>
                <input name="subject" placeholder="Subject" required />
              </label>
              <label>
                <span className="kamuta-visually-hidden">Your Message</span>
                <textarea name="message" placeholder="Your Message" required rows="5" />
              </label>
              <div className="kamuta-contact-actions">
                <button className="kamuta-primary-button" type="submit">
                  <Icon name="mail" size={17} /> Send via Email
                </button>
                <a
                  className="kamuta-primary-button"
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

      <footer className="kamuta-footer">
        <div className="kamuta-footer-grid">
          <div className="kamuta-footer-section">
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
          <div className="kamuta-footer-section">
            <h4>Contact Information</h4>
            <ul className="kamuta-footer-contact">
              <li><Icon name="mail" size={17} /><a href="mailto:delishkamuta@gmail.com">delishkamuta@gmail.com</a></li>
              <li><Icon name="mail" size={17} /><a href="mailto:fridamutesi@gmail.com">fridamutesi@gmail.com</a></li>
              <li><Icon name="phone" size={17} /><a href="tel:+250788301848">+250 788 301 848</a></li>
              <li><Icon name="phone" size={17} /><a href="tel:+250788309472">+250 788 309 472</a></li>
              <li><Icon name="location" size={17} /><span>Kigali, Rwanda</span></li>
            </ul>
          </div>
          <div className="kamuta-footer-section">
            <h4>Follow Us</h4>
            <div className="kamuta-social-links">
              <a aria-label="Facebook" href="https://www.facebook.com/profile.php?id=61568564767283" rel="noreferrer" target="_blank">f</a>
              <a aria-label="Instagram" href="https://www.instagram.com/kamuta_ltd?igsh=eGFlYnAzY3hneXVl" rel="noreferrer" target="_blank"><Icon name="instagram" size={20} /></a>
              <a aria-label="X" href="https://x.com/KamutaLtd?t=mEMRo0_6QsFNGqRvOC84Rw&s=09" rel="noreferrer" target="_blank"><Icon name="x" size={18} /></a>
              <a aria-label="WhatsApp" href="https://wa.me/qr/CUQINPFSCEHSN1" rel="noreferrer" target="_blank"><Icon name="whatsapp" size={19} /></a>
              <a aria-label="TikTok" href="https://www.tiktok.com/@kamuta_ltd?_t=ZM-8sZ9j8wkRmq&_r=1" rel="noreferrer" target="_blank">♪</a>
            </div>
          </div>
          <div className="kamuta-footer-section">
            <h4>Business Hours</h4>
            <ul className="kamuta-hours">
              <li>Monday - Friday: 8:00 AM - 6:00 PM</li>
              <li>Saturday: 9:00 AM - 5:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
            <button
              aria-pressed={darkMode}
              className="kamuta-theme-toggle"
              onClick={() => setDarkMode((enabled) => !enabled)}
              type="button"
            >
              Dark / Light Mode: <span className="kamuta-toggle-track"><span /></span>
            </button>
          </div>
        </div>
        <p className="kamuta-copyright">
          Copyright © 2015 Kamuta Ltd. All Rights Reserved. Designed By Michel MUNEZERO
        </p>
      </footer>
    </div>
  )
}

export default LandingPage
