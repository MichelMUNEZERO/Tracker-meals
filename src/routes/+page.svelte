<script>
    import { browser } from '$app/environment';
    import { goto } from '$app/navigation';
    import { themeStore } from '$lib/stores/theme.js';
    import { localeStore } from '$lib/stores/locale.js';
    import { translate } from '$lib/i18n.js';
    import { authStore } from '$lib/stores/auth.js';
    import { getAuthHomePath, getRoleHomePath } from '$lib/utils/guards.js';
    import { Menu, X, LogIn, Star, Bot } from 'lucide-svelte';

    function tr(key) {
      return translate($localeStore, key);
    }

    const serviceItems = [
      {
        title: 'Delivery Service',
        image: "https://kamutaltd.vercel.app/Photo/Service's%20photo/Delivery%20Services%20photo.jpg",
        description:
          'Fresh, delicious meals delivered right to your doorstep. Perfect for corporate events and private gatherings.'
      },
      {
        title: 'Wedding Catering',
        image: "https://kamutaltd.vercel.app/Photo/Service's%20photo/Wedding%20Catering.jpg",
        description: 'Make your special day unforgettable with our exquisite wedding catering services.'
      },
      {
        title: 'Small Parties',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
        description: 'Perfect catering solutions for intimate gatherings and small celebrations.'
      },
      {
        title: 'Corporate Events',
        image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
        description: 'Professional catering services for business meetings and corporate events.'
      },
      {
        title: 'Meeting Catering',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
        description: 'Keep your team energized with our professional meeting catering services.'
      },
      {
        title: 'Fine Dining',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
        description: 'Experience the art of fine dining with our premium catering services.'
      }
    ];

    const teamItems = [
      {
        name: 'waiters',
        role: 'Service Staff',
        image: "https://kamutaltd.vercel.app/Photo/Photo's%20Team/WhatsApp%20Image%202025-11-18%20at%2011.18.28_f9dc515c.jpg"
      },
      {
        name: 'Mind Master',
        role: 'Owner',
        image: "https://kamutaltd.vercel.app/Photo/Photo's%20Team/WhatsApp%20Image%202025-11-18%20at%2011.18.42_82541c8f.jpg"
      },
      {
        name: 'Chef',
        role: 'Head Chef',
        image: "https://kamutaltd.vercel.app/Photo/Photo's%20Team/WhatsApp%20Image%202025-11-18%20at%2011.18.42_885f654a.jpg"
      },
      {
        name: 'Cleaning Staff',
        role: 'Janitorial Team',
        image: "https://kamutaltd.vercel.app/Photo/Photo's%20Team/WhatsApp%20Image%202025-11-18%20at%2011.18.43_9960b09c.jpg"
      }
    ];

    const aboutBullets = [
      'Experienced and professional team',
      'Fresh, high-quality ingredients',
      'Customized menu options',
      'Exceptional customer service',
      'Competitive pricing'
    ];

    import discoveryLogo from '$lib/Photo/Discovery School logo.jpg';
    import faoLogo from '$lib/Photo/logo FAO.png';
    import pamLogo from '$lib/Photo/LOGO-PAM-300x151.jpg';
    import urLogo from '$lib/Photo/portrait_ur_logo.jpg';
    import regLogo from '$lib/Photo/REG LOGO.png';
    import undpLogo from '$lib/Photo/UNDP LOGO.png';

    const clientLogos = [
      { alt: 'Discovery School', src: discoveryLogo },
      { alt: 'FAO', src: faoLogo },
      { alt: 'PAM', src: pamLogo },
      { alt: 'University of Rwanda', src: urLogo },
      { alt: 'REG', src: regLogo },
      { alt: 'UNDP', src: undpLogo }
    ];

    const GALLERY_STORAGE_KEY = 'michel_gallery_v1';

    let galleryItems = $state([
      {
        title: 'Corporate Lunch Setup',
        image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Wedding Table Service',
        image: 'https://images.unsplash.com/photo-1529543544282-51f2b7b8a5c2?auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Event Buffet',
        image: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Chef Presentation',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Dessert Service',
        image: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Serving Team',
        image: "https://kamutaltd.vercel.app/Photo/Photo's%20Team/WhatsApp%20Image%202025-11-18%20at%2011.18.28_f9dc515c.jpg"
      }
    ]);

    function loadGallery() {
      if (!browser) return;
      try {
        const raw = localStorage.getItem(GALLERY_STORAGE_KEY);
        if (raw) {
          galleryItems = JSON.parse(raw);
        }
      } catch {}
    }

    const sectionNavItems = [
      { key: 'home', label: 'Home', href: '#home', kind: 'home', icon: 'fa-solid fa-house' },
      { key: 'services', label: 'Services', href: '#services', icon: 'fa-solid fa-bell-concierge' },
      { key: 'team', label: 'Meet Our Team', href: '#team', icon: 'fa-solid fa-users' },
      { key: 'about', label: 'About Us', href: '#about', icon: 'fa-solid fa-circle-info' },
      { key: 'gallery', label: 'Gallery', kind: 'gallery', icon: 'fa-regular fa-images' },
      { key: 'grok', label: 'Chat with Grok', href: '/dashboard/feedback', kind: 'grok', icon: 'fa-solid fa-robot' },
      { key: 'contact', label: 'Contact', href: '#contact', icon: 'fa-solid fa-envelope' }
    ];

    
    let mapOpen = $state(false);
    let authState = $state({
      isAuthenticated: false,
      role: null
    });
    let mobileMenuOpen = $state(false);
    let lightboxItem = $state(null);
    let galleryModalOpen = $state(false);
    let contactName = $state('');
    let contactEmail = $state('');
    let contactSubject = $state('');
    let contactMessage = $state('');

    const emailAddress = 'delishkamuta@gmail.com';

    const mobileMenuId = 'landing-mobile-menu';

    function openMenu() {
      mobileMenuOpen = true;
    }

    function closeMenu() {
      mobileMenuOpen = false;
    }

    let homeHref = $derived(getAuthHomePath(authState));
    let loginHref = $derived(
      authState.isAuthenticated ? getRoleHomePath(authState.role) : '/login'
    );
    let loginLabel = $derived(authState.isAuthenticated ? 'Dashboard' : 'Login');

    function scrollToSection(id) {
      if (!browser) return;
      const section = document.getElementById(id);
      if (!section) return;
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${id}`);
    }

    function navigateHome(event) {
      closeMenu();
      const target = getAuthHomePath(authState);

      if (target !== '/') {
        event.preventDefault();
        goto(target);
        return;
      }

      event.preventDefault();
      scrollToSection('home');
    }

    function navigateNavItem(item, event) {
      closeMenu();

      if (item.kind === 'gallery') {
        event.preventDefault();
        openGalleryModal();
        return;
      }

      if (item.kind === 'grok') {
        event.preventDefault();
        goto(authState.isAuthenticated ? '/dashboard/feedback' : '/login');
        return;
      }

      if (item.kind === 'home') {
        navigateHome(event);
        return;
      }

      if (item.href?.startsWith('#')) {
        event.preventDefault();
        scrollToSection(item.href.slice(1));
      }
    }

    function navigateLogin(event) {
      event.preventDefault();
      closeMenu();
      goto(loginHref);
    }

    function makeMailto() {
      const subject = encodeURIComponent(
        contactSubject || 'Catering inquiry from Michel Events website'
      );
      const body = encodeURIComponent(
        [
          `Name: ${contactName || 'N/A'}`,
          `Email: ${contactEmail || 'N/A'}`,
          '',
          contactMessage || 'Hello, I would like to book your catering services.'
        ].join('\n')
      );

      return `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    }

    function makeWhatsAppLink() {
      const text = encodeURIComponent(
        [
          contactSubject || 'Catering inquiry',
          contactName ? `Name: ${contactName}` : null,
          contactEmail ? `Email: ${contactEmail}` : null,
          contactMessage || 'Hello, I would like to chat about catering services.'
        ]
          .filter(Boolean)
          .join('\n')
      );

      return `https://wa.me/qr/CUQINPFSCEHSN1?text=${text}`;
    }

    function openMailClient() {
      if (!browser) return;
      window.location.href = makeMailto();
    }

    function openWhatsAppChat() {
      if (!browser) return;
      window.open(makeWhatsAppLink(), '_blank', 'noopener,noreferrer');
    }

    function openClientLink(index) {
      const socialLinks = [
        'https://www.facebook.com/profile.php?id=61568564767283',
        'https://www.instagram.com/kamuta_ltd?igsh=eGFlYnAzY3hneXVl',
        'https://x.com/KamutaLtd?t=mEMRo0_6QsFNGqRvOC84Rw&s=09',
        'https://wa.me/qr/CUQINPFSCEHSN1',
        'https://www.tiktok.com/@kamuta_ltd?_t=ZM-8sZ9j8wkRmq&_r=1'
      ];

      if (!browser) return;
      window.open(socialLinks[index], '_blank', 'noopener,noreferrer');
    }

    function submitContact(event) {
      event.preventDefault();
      openMailClient();
    }

    function stopLightboxClick(event) {
      event.stopPropagation();
    }

    function handleLightboxKeydown(event) {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        lightboxItem = null;
      }
    }

    function openGalleryModal() {
      galleryModalOpen = true;
      // If a lightbox was open before, ensure we start clean.
      lightboxItem = null;
    }

    function closeGalleryModal() {
      galleryModalOpen = false;
      lightboxItem = null;
    }

    function openMapModal() {
      mapOpen = true;
    }

    function closeMapModal() {
      mapOpen = false;
    }

    function handleMapModalKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMapModal();
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        closeMapModal();
      }
    }

    function handleGalleryModalKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeGalleryModal();
      } else if (event.key === 'Enter' || event.key === ' ') {
        // Allow closing when the backdrop itself is focused.
        event.preventDefault();
        closeGalleryModal();
      }
    }

    $effect(() => {
      const unsubscribe = authStore.subscribe((value) => {
        authState = {
          isAuthenticated: value.isAuthenticated,
          role: value.role
        };
      });
      return unsubscribe;
    });

    

    $effect(() => {
      if (!browser) return;
      document.body.classList.toggle('gallery-modal-open', galleryModalOpen);
      return () => document.body.classList.remove('gallery-modal-open');
    });

    $effect(() => {
      if (!browser) return;
      document.body.classList.toggle('mobile-menu-open', mobileMenuOpen);
      return () => document.body.classList.remove('mobile-menu-open');
    });

    $effect(() => {
      if (!browser) return;
      document.body.classList.toggle('map-modal-open', mapOpen);
      return () => document.body.classList.remove('map-modal-open');
    });

    $effect(() => {
      if (!browser) return;
      document.body.classList.toggle('reviews-modal-open', reviewsModalOpen);
      return () => document.body.classList.remove('reviews-modal-open');
    });

    // --- Reviews State & Logic ---
    const REVIEWS_STORAGE_KEY = 'michel_reviews_v1';

    let reviews = $state([]);
    let reviewName = $state('');
    let rating = $state(0);
    let comment = $state('');
    let submittingReview = $state(false);
    let showForm = $state(false);
    let reviewsModalOpen = $state(false);

    function openReviewsModal() {
      reviewsModalOpen = true;
      mobileMenuOpen = false;
    }

    function closeReviewsModal() {
      reviewsModalOpen = false;
    }

    function handleReviewsModalKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeReviewsModal();
      }
    }

    function sampleReviews() {
      return [
        { id: 1, name: 'Alice', rating: 5, comment: 'Excellent catering — great flavours and timely service.', date: Date.now() - 1000 * 60 * 60 * 24 * 7 },
        { id: 2, name: 'James', rating: 4, comment: 'Very good overall. A little late but food was delicious.', date: Date.now() - 1000 * 60 * 60 * 24 * 3 }
      ];
    }

    function loadReviews() {
      if (!browser) return;
      try {
        const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
        reviews = raw ? JSON.parse(raw) : sampleReviews();
      } catch {
        reviews = sampleReviews();
      }
    }

    function saveReviews() {
      if (!browser) return;
      try {
        localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
      } catch {}
    }

    $effect(() => {
      if (!browser) return;
      loadReviews();
      loadGallery();
    });

    const approvedReviews = $derived(reviews.filter(r => !r.status || r.status === 'approved'));
    const averageRating = $derived(approvedReviews.length ? (approvedReviews.reduce((s, r) => s + r.rating, 0) / approvedReviews.length) : 0);

    function setRating(value) {
      rating = value;
    }

    function submitReview(e) {
      e.preventDefault();
      if (!rating || !comment.trim()) return;
      submittingReview = true;
      const newReview = {
        id: Date.now(),
        name: reviewName.trim() || 'Anonymous',
        rating,
        comment: comment.trim(),
        date: Date.now(),
        status: 'pending'
      };

      reviews = [newReview, ...reviews];
      saveReviews();

      // reset
      reviewName = '';
      rating = 0;
      comment = '';
      submittingReview = false;
      showForm = false;
    }

    function formatReviewDate(ts) {
      try {
        return new Date(ts).toLocaleDateString();
      } catch {
        return '';
      }
    }
  </script>

  <svelte:head>
    <title>Michel Events</title>
    <meta
      name="description"
          content="Michel Events catering services in Kigali, Rwanda. Book delivery, weddings, corporate events, and private celebrations."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
    <link
      href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
    />
  </svelte:head>

  <div class="landing">
    <header class="site-header">
      <div class="header-container">
        <a href={homeHref} class="logo" onclick={navigateHome}>
          <span class="logo-mark" aria-hidden="true">
            <img
              src="https://kamutaltd.vercel.app/Photo/KAMUTA%20LTD%20%20LOGO.png"
              alt="Michel Events logo"
              loading="eager"
            />
          </span>
          <span class="logo-text">
            <span class="logo-title">
              MICHEL <span class="logo-title-accent">EVENTS</span>
            </span>
            <span class="logo-subtitle">Catering Services</span>
          </span>
        </a>

        <nav class="main-nav" aria-label="Main navigation">
          <div class="nav-links desktop-nav-links">
            {#each sectionNavItems as item}
              {#if item.kind === 'gallery'}
                <button
                  type="button"
                  class="nav-link gallery-nav-link"
                  aria-label="Open gallery"
                  onclick={(event) => navigateNavItem(item, event)}
                >
                  {item.label}
                </button>
              {:else}
                <a
                  href={item.kind === 'home' ? homeHref : item.href}
                  class="nav-link"
                  onclick={(event) => navigateNavItem(item, event)}
                >
                  {item.label}
                </a>
              {/if}
            {/each}
          </div>
        </nav>

        <div class="auth-nav">
          <button
            type="button"
            class="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuId}
            onclick={() => (mobileMenuOpen ? closeMenu() : openMenu())}
          >
            {#if mobileMenuOpen}
              <X size={24} />
            {:else}
              <Menu size={24} />
            {/if}
          </button>
          <a href={loginHref} class="login-btn" onclick={navigateLogin}>
            <LogIn size={18} />
            {loginLabel}
          </a>
        </div>
      </div>
    </header>

    {#if mobileMenuOpen}
      <button
        type="button"
        class="mobile-menu-backdrop active"
        aria-label="Close menu"
        onclick={closeMenu}
      ></button>
    {/if}

    <aside id={mobileMenuId} class:mobile-nav-open={mobileMenuOpen} class="mobile-menu-panel" aria-label="Main navigation">
      <div class="mobile-menu-header">
        <div class="mobile-menu-header-brand">
          <span class="mobile-menu-eyebrow">Navigation</span>
          <span class="mobile-menu-title">Michel Events</span>
        </div>
        <button type="button" class="mobile-close-btn" aria-label="Close menu" onclick={closeMenu}>
          <X size={22} />
        </button>
      </div>

      <nav class="mobile-menu-links" aria-label="Mobile navigation">
        {#each sectionNavItems as item}
          {#if item.kind === 'gallery'}
            <button
              type="button"
              class="nav-link gallery-nav-link"
              aria-label="Open gallery"
              onclick={(event) => navigateNavItem(item, event)}
            >
              <i class={`${item.icon} menu-item-icon`} aria-hidden="true"></i>
              {item.label}
            </button>
          {:else}
            <a
              href={item.kind === 'home' ? homeHref : item.href}
              class="nav-link"
              onclick={(event) => navigateNavItem(item, event)}
            >
              <i class={`${item.icon} menu-item-icon`} aria-hidden="true"></i>
              {item.label}
            </a>
          {/if}
        {/each}
      </nav>

      <div class="mobile-menu-footer">
        <a href={loginHref} class="login-btn login-mobile-link" onclick={navigateLogin}>
          <LogIn size={18} />
          <span class="login-mobile-text">{loginLabel}</span>
        </a>
      </div>
    </aside>

    

    <main>
      <section id="home" class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">{tr('Michel Events Catering Services')}</h1>
          <span>{tr('Quality is our priority')}</span>
          <p>{tr('Creating unforgettable culinary experiences for your special occasions')}</p>
          <div class="hero-buttons">
            <button type="button" class="cta-button hero-email-btn" onclick={openMailClient}>
              <i class="fa-solid fa-envelope"></i>
              {tr('Book via Email')}
            </button>
            <button type="button" class="cta-button hero-whatsapp-btn" onclick={openWhatsAppChat}>
              <i class="fa-brands fa-whatsapp"></i>
              {tr('Book via WhatsApp')}
            </button>
            <button type="button" class="cta-button hero-grok-btn" onclick={() => goto(authState.isAuthenticated ? '/dashboard/feedback' : '/login')}>
              <Bot size={18} />
              Chat with Grok
            </button>
          </div>
        </div>
      </section>

      <section id="services" class="services-section">
        <div class="section-title">
          <h2>{tr('Our Services')}</h2>
          <p>{tr('Discover our range of premium catering solutions')}</p>
        </div>

        <div class="cards">
          {#each serviceItems as item}
            <article class="Cards-contain fade-card">
              <div class="card-image">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div class="card-content">
                <h2>{tr(item.title)}</h2>
                <p>{tr(item.description)}</p>
              </div>
            </article>
          {/each}
        </div>
      </section>

      <section id="team" class="team-section">
        <div class="section-title">
          <h2>{tr('Meet Our Team')}</h2>
          <p>{tr("The talented people behind Michel Events' exceptional services")}</p>
        </div>

        <div class="team-grid">
          {#each teamItems as member}
            <article class="team-card fade-card">
              <div class="team-image">
                <img src={member.image} alt={member.name} loading="lazy" />
              </div>
              <div class="team-info">
                <h3>{tr(member.name)}</h3>
                <p class="team-role">{tr(member.role)}</p>
              </div>
            </article>
          {/each}
        </div>
      </section>

      <section id="about" class="about-section">
        <div class="section-title">
          <h2>{tr('About Us')}</h2>
          <p>{tr('Learn more about our story and commitment to excellence')}</p>
        </div>

        <div class="about-content">
          <div class="about-image">
            <img src="https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" alt="Our Team" loading="lazy" />
          </div>
          <div class="about-text">
            <h3>{tr('Our Story')}</h3>
            <p>{tr('Founded in 2024, Michel Events Catering Services has been serving Kigali with exceptional culinary experiences. Our journey began with a simple mission: to provide high-quality, delicious food for every occasion.')}</p>

            <h3>{tr('Our Mission')}</h3>
            <p>{tr('We are committed to creating memorable dining experiences through our passion for food, attention to detail, and dedication to customer satisfaction. Our team of professional chefs and staff work tirelessly to ensure every event is a success.')}</p>

            <h3>{tr('Why Choose Us')}</h3>
            <ul>
              {#each aboutBullets as bullet}
                <li>{tr(bullet)}</li>
              {/each}
            </ul>
          </div>
        </div>
      </section>

      <section id="gallery" class="clients-section gallery-section">
        <div class="section-title">
          <h2>{tr('Our Gallery')}</h2>
          <p>{tr('Moments from our catering and event setups')}</p>
        </div>

        <div class="gallery-feature">
          <div class="gallery-feature-media">
            <img
              src={galleryItems[0].image}
              alt={galleryItems[0].title}
              loading="lazy"
            />
            <div class="gallery-feature-media-sheen" aria-hidden="true"></div>
          </div>

          <div class="gallery-feature-content">
            <h3>{tr('View the full gallery')}</h3>
            <p>{tr('Tap the button to explore all photos in a clean, professional view.')}</p>
            <button type="button" class="cta-button gallery-open-btn" onclick={openGalleryModal}>
              <i class="fa-solid fa-images" aria-hidden="true"></i>
              {tr('View Full Gallery')}
            </button>
          </div>
        </div>
      </section>

      <section class="clients-section">
        <div class="section-title">
          <h2>{tr('Our Clients')}</h2>
          <p>{tr('Proud to serve leading organizations across Rwanda')}</p>
        </div>

        <div class="scroller-container">
          <div class="scroller">
            {#each Array(3) as _}
              {#each clientLogos as client}
                <div class="card">
                  <img class="card-image" src={client.src} alt={client.alt} loading="lazy" />
                </div>
              {/each}
            {/each}
          </div>
        </div>
      </section>



      <section id="contact" class="contact-section">
        <div class="section-title">
          <h2>{tr('Contact Us')}</h2>
          <p>{tr('Get in touch with us for your next event')}</p>
        </div>

        <div class="contact-container">
          <div class="contact-info">
            <button
              type="button"
              class="info-item clickable-location"
              aria-expanded={mapOpen}
              aria-controls="location-map-modal"
              onclick={openMapModal}
            >
              <i class="fa-solid fa-location-dot"></i>
              <h3>{tr('Location')}</h3>
              <p>KK61st Kn5rd kigali</p>
              <p>Kigali, Rwanda</p>
              <span class="location-hint">{tr('Click to view on map')}</span>
            </button>

            <div class="info-item">
              <i class="fa-solid fa-phone"></i>
              <h3>{tr('Phone')}</h3>
              <p>
                <a href="tel:+250788301848">+250 788 301 848</a>
              </p>
              <p>
                <a href="tel:+250788309472">+250 788 309 472</a>
              </p>
            </div>

            <div class="info-item">
              <i class="fa-solid fa-envelope"></i>
              <h3>{tr('Email')}</h3>
              <p>
                <a href="mailto:delishkamuta@gmail.com">delishkamuta@gmail.com</a>
              </p>
              <p>
                <a href="mailto:fridamutesi@gmail.com">fridamutesi@gmail.com</a>
              </p>
            </div>
          </div>

          <form class="contact-form" onsubmit={submitContact}>
            <div class="form-group">
              <input bind:value={contactName} type="text" placeholder="Your Name" aria-label="Your Name" />
            </div>
            <div class="form-group">
              <input bind:value={contactEmail} type="email" placeholder="Your Email" aria-label="Your Email" />
            </div>
            <div class="form-group">
              <input bind:value={contactSubject} type="text" placeholder="Subject" aria-label="Subject" />
            </div>
            <div class="form-group">
              <textarea bind:value={contactMessage} placeholder="Your Message" aria-label="Your Message"></textarea>
            </div>
            <div class="contact-buttons">
              <button type="submit" class="submit-email-btn">
                <i class="fa-solid fa-envelope"></i>
                {tr('Send via Email')}
              </button>
              <button type="button" class="whatsapp-btn" onclick={openWhatsAppChat}>
                <i class="fa-brands fa-whatsapp"></i>
                {tr('Chat on WhatsApp')}
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>

    <footer>
      <div class="footer-content">
        <div class="footer-section">
          <h4>Quick Links</h4>
          <ul>
            {#each sectionNavItems as item}
              <li>
                {#if item.kind === 'gallery'}
                  <a href="#gallery" onclick={(event) => navigateNavItem(item, event)}>{item.label}</a>
                {:else}
                  <a
                    href={item.kind === 'home' ? homeHref : item.href}
                    onclick={(event) => navigateNavItem(item, event)}
                  >
                    {item.label}
                  </a>
                {/if}
              </li>
            {/each}
            <li>
              <a
                href="#reviews"
                onclick={(event) => {
                  event.preventDefault();
                  openReviewsModal();
                }}
              >
                Reviews
              </a>
            </li>
          </ul>
        </div>

        <div class="footer-section">
          <h4>Contact Information</h4>
          <ul>
            <li><i class="fa-solid fa-envelope"></i> delishkamuta@gmail.com</li>
            <li><i class="fa-solid fa-envelope"></i> fridamutesi@gmail.com</li>
            <li><i class="fa-solid fa-phone"></i> +250 788 301 848</li>
            <li><i class="fa-solid fa-phone"></i> +250 788 309 472</li>
            <li><i class="fa-solid fa-location-dot"></i> Kigali, Rwanda</li>
          </ul>
        </div>

        <div class="footer-section">
          <h4>Follow Us</h4>
          <div class="social-links">
            <button type="button" class="facebook" aria-label="Facebook" onclick={() => openClientLink(0)}><i class="fa-brands fa-facebook-f"></i></button>
            <button type="button" class="instagram" aria-label="Instagram" onclick={() => openClientLink(1)}><i class="fa-brands fa-instagram"></i></button>
            <button type="button" class="x-twitter" aria-label="X" onclick={() => openClientLink(2)}><i class="fa-brands fa-x-twitter"></i></button>
            <button type="button" class="whatsapp" aria-label="WhatsApp" onclick={() => openClientLink(3)}><i class="fa-brands fa-whatsapp"></i></button>
            <button type="button" class="tiktok" aria-label="TikTok" onclick={() => openClientLink(4)}><i class="fa-brands fa-tiktok"></i></button>
          </div>
        </div>

        <div class="footer-section">
          <h4>Business Hours</h4>
          <ul>
            <li>Monday - Friday: 8:00 AM - 6:00 PM</li>
            <li>Saturday: 9:00 AM - 5:00 PM</li>
            <li>Sunday: Closed</li>
            <li class="language-line">
              <label for="landing-language">{tr('Language')}:</label>
              <select
                id="landing-language"
                value={$localeStore}
                onchange={(event) => localeStore.set(event.currentTarget.value)}
                aria-label={tr('Language')}
              >
                {#each localeStore.locales as option}
                  <option value={option.code}>{tr(option.label)}</option>
                {/each}
              </select>
            </li>
            <li class="theme-line">
              <span>Dark / Light Mode:</span>
              <button type="button" class="footer-theme-toggle" aria-label="Toggle dark mode" onclick={() => themeStore.cyclePreference()}>
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'/%3E%3C/svg%3E" alt="" />
              </button>
            </li>
          </ul>
        </div>
      </div>

      <p class="copyright">Copyright © 2015 Michel Events. All Rights Reserved. Designed By Michel MUNEZERO</p>
    </footer>

    {#if galleryModalOpen}
      <div
        class="gallery-modal-backdrop"
        role="dialog"
        tabindex="0"
        aria-modal="true"
        aria-label="Gallery"
        onclick={(e) => {
          // Close only when clicking the backdrop itself.
          if (e.target === e.currentTarget) closeGalleryModal();
        }}
        onkeydown={handleGalleryModalKeydown}
      >
        <div class="gallery-modal">
          <div class="gallery-modal-header">
            <h3>Our Gallery</h3>
            <button
              type="button"
              class="close-gallery-btn"
              aria-label="Close gallery"
              onclick={closeGalleryModal}
            >
              <X size={28} />
            </button>
          </div>

          <div class="gallery-grid gallery-modal-grid">
            {#each galleryItems as item}
              <button type="button" class="gallery-item" onclick={() => (lightboxItem = item)}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <span class="gallery-overlay"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
              </button>
            {/each}
          </div>
        </div>
      </div>
    {/if}

    {#if lightboxItem}
      <div class="lightbox" role="dialog" tabindex="0" aria-modal="true" aria-label={lightboxItem.title} onclick={() => (lightboxItem = null)} onkeydown={handleLightboxKeydown}>
        <div class="lightbox-content">
          <button type="button" class="close-lightbox" aria-label="Close image preview" onclick={() => (lightboxItem = null)}>
            <X size={34} />
          </button>
          <img src={lightboxItem.image} alt={lightboxItem.title} />
        </div>
      </div>
    {/if}

    {#if mapOpen}
      <div
        class="map-modal-backdrop"
        role="dialog"
        tabindex="0"
        aria-modal="true"
        aria-labelledby="location-map-title"
        onclick={(e) => {
          if (e.target === e.currentTarget) closeMapModal();
        }}
        onkeydown={handleMapModalKeydown}
      >
        <div class="map-modal" id="location-map-modal">
          <div class="map-modal-header">
            <div class="map-modal-heading">
              <h3 id="location-map-title">Kigali, Rwanda</h3>
              <p class="map-modal-address">KK61st Kn5rd kigali, Kigali, Rwanda</p>
            </div>
            <button type="button" class="close-map-btn" aria-label="Close map" onclick={closeMapModal}>
              <X size={28} />
            </button>
          </div>
          <iframe
            title="Michel Events location map"
            src="https://www.google.com/maps?q=KK61st%20Kn5rd%20kigali%20Kigali%2C%20Rwanda&output=embed"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
          <div class="map-modal-footer">
            <a
              class="map-external-link"
              href="https://www.google.com/maps/search/?api=1&query=KK61st+Kn5rd+kigali+Kigali+Rwanda"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    {/if}

    {#if reviewsModalOpen}
      <div
        class="reviews-modal-backdrop"
        role="dialog"
        tabindex="0"
        aria-modal="true"
        aria-label="Customer Reviews"
        onclick={(e) => {
          if (e.target === e.currentTarget) closeReviewsModal();
        }}
        onkeydown={handleReviewsModalKeydown}
      >
        <div class="reviews-modal">
          <div class="reviews-modal-header">
            <h3>Customer Reviews</h3>
            <button
              type="button"
              class="close-reviews-btn"
              aria-label="Close reviews"
              onclick={closeReviewsModal}
            >
              <X size={28} />
            </button>
          </div>

          <div class="reviews-modal-body">
            <div class="reviews-container">
              <div class="reviews-summary-card">
                <div class="avg-rating-box">
                  <span class="avg-num">{averageRating.toFixed(1)}</span>
                  <div class="avg-meta-info">
                    <div class="avg-stars">
                      {#each Array(5) as _, i}
                        <Star size={18} class={i < Math.round(averageRating) ? 'star-filled' : 'star-empty'} />
                      {/each}
                    </div>
                    <span class="review-count">{approvedReviews.length} review{approvedReviews.length === 1 ? '' : 's'}</span>
                  </div>
                </div>
              </div>

              <div class="reviews-grid">
                <div class="reviews-list">
                  {#if approvedReviews.length === 0}
                    <p class="empty-reviews">No reviews yet — be the first to leave feedback!</p>
                  {:else}
                    {#each approvedReviews as r}
                      <article class="review-card">
                        <header class="review-card-header">
                          <div class="reviewer-meta">
                            <strong class="reviewer-name">{r.name}</strong>
                            <time class="review-date" datetime={new Date(r.date).toISOString()}>{formatReviewDate(r.date)}</time>
                          </div>
                          <div class="review-rating-stars">
                            {#each Array(5) as _, i}
                              <Star size={14} class={i < r.rating ? 'star-filled' : 'star-empty'} />
                            {/each}
                          </div>
                        </header>
                        <p class="review-text">{r.comment}</p>
                      </article>
                    {/each}
                  {/if}
                </div>

                <div class="reviews-form-wrapper">
                  {#if !showForm}
                    <div class="write-review-invite-card fade-card">
                      <i class="fa-solid fa-pen-to-square invite-icon"></i>
                      <h3>Share Your Experience</h3>
                      <p>Have you booked Michel Events catering services? We would love to hear your thoughts!</p>
                      <button type="button" class="btn btn-primary invite-btn" onclick={() => showForm = true}>
                        Write a Review
                      </button>
                    </div>
                  {:else}
                    <form onsubmit={submitReview} class="review-form-card fade-card">
                      <div class="form-header">
                        <h3>Leave a review</h3>
                        <button type="button" class="close-form-btn" onclick={() => showForm = false} aria-label="Close review form">
                          <X size={20} />
                        </button>
                      </div>
                      <p class="form-instructions">Choose a rating and share your thoughts.</p>

                      <div class="form-field">
                        <label for="review-name" class="field-label">Your Name (optional)</label>
                        <input id="review-name" type="text" bind:value={reviewName} placeholder="Jane Doe" class="review-input" />
                      </div>

                      <div class="form-field">
                        <span class="field-label">Your Rating</span>
                        <div class="star-rating-selector" role="radiogroup" aria-label="Star rating">
                          {#each [1, 2, 3, 4, 5] as v}
                            <button
                              type="button"
                              class="star-select-btn"
                              aria-pressed={rating === v}
                              onclick={() => setRating(v)}
                              aria-label={`${v} star${v > 1 ? 's' : ''}`}
                            >
                              <Star size={20} class={v <= rating ? 'star-filled' : 'star-empty'} />
                            </button>
                          {/each}
                        </div>
                      </div>

                      <div class="form-field">
                        <label for="review-comment" class="field-label">Comment</label>
                        <textarea id="review-comment" rows="4" bind:value={comment} placeholder="Tell us about your experience..." class="review-textarea"></textarea>
                      </div>

                      <div class="form-actions">
                        <button type="submit" class="submit-review-btn" disabled={submittingReview || !rating || !comment.trim()}>
                          Submit Review
                        </button>
                      </div>
                    </form>
                  {/if}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    {/if}
  </div>

  <style>
    :global(html) {
      scroll-behavior: smooth;
    }

    :global(body) {
      overflow-x: hidden;
    }

    :global(body.mobile-menu-open) {
      overflow: hidden;
    }

    :global(body.gallery-modal-open),
    :global(body.map-modal-open) {
      overflow: hidden;
    }

    .landing {
      /* Reuse the app-wide theme tokens for consistent colors. */
      --primary-color: var(--color-primary);
      --secondary-color: var(--color-secondary);
      --accent-color: var(--color-accent);
      --text-color: var(--color-text);
      --light-bg: var(--color-surface);
      --hover-color: var(--color-accent-hover);
      --section-padding: 80px 20px;
      font-family: 'Poppins', Arial, sans-serif;
      background-color: var(--color-bg);
      color: var(--text-color);
      min-height: 100vh;
      overflow-x: hidden;
    }

    .site-header {
      background: color-mix(in srgb, var(--color-surface) 82%, transparent);
      padding: 0.85rem 3rem;
      position: fixed;
      width: 100%;
      top: 0;
      z-index: 1000;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.16);
      border-bottom: 1px solid var(--color-border);
      color: var(--color-heading);
      display: flex;
      justify-content: space-between;
      align-items: center;
      backdrop-filter: blur(10px);
    }

    .header-container {
      max-width: 1200px;
      width: 100%;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.9rem;
      text-decoration: none;
    }

    .logo-mark {
      width: 46px;
      height: 46px;
      border-radius: 14px;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.35rem;
      flex-shrink: 0;
      overflow: hidden;
    }

    .logo-mark img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 12px;
    }

    .logo-text {
      display: flex;
      flex-direction: column;
      line-height: 1;
      min-width: 180px;
    }

    .logo-title {
      color: var(--color-heading);
      font-size: 1.25rem;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .logo-title-accent {
      color: var(--accent-color);
      letter-spacing: 0.08em;
    }

    .logo-subtitle {
      margin-top: 0.25rem;
      color: var(--color-text-muted);
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.02em;
    }

    .main-nav {
      display: flex;
      gap: 2rem;
      align-items: center;
    }

    .mobile-menu-panel {
      display: none;
    }

    .nav-link {
      color: var(--color-heading);
      text-decoration: none;
      font-weight: 500;
      position: relative;
      padding: 0.5rem 1rem;
      border-radius: 5px;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      transition: all 0.3s ease;
      background: transparent;
      border: 0;
      cursor: pointer;
    }

    .nav-link:hover {
      background-color: var(--color-bg);
      transform: translateY(-1px);
      color: var(--color-accent-hover);
    }

    .nav-link:focus-visible {
      outline: 2px solid rgba(243, 156, 18, 0.9);
      outline-offset: 2px;
    }

    .login-mobile-link {
      display: none;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .desktop-nav-links {
      display: flex;
    }

    .mobile-menu-header,
    .mobile-menu-links,
    .mobile-menu-footer,
    .menu-item-icon,
    .mobile-menu-toggle,
    .mobile-close-btn,
    .mobile-menu-backdrop {
      display: none;
    }

    .auth-nav {
      display: flex;
      gap: 1rem;
      align-items: center;
    }

    .login-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.6rem 1.1rem;
      border-radius: 999px;
      text-decoration: none;
      font-weight: 600;
      color: var(--color-on-brand);
      background: linear-gradient(135deg, var(--accent-color), var(--secondary-color));
      border: 1px solid color-mix(in srgb, var(--color-surface) 22%, transparent);
      transition: all 0.3s ease;
      box-shadow: 0 12px 24px rgba(231, 76, 60, 0.18);
    }

    .login-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 16px 30px rgba(231, 76, 60, 0.25);
      color: #ffffff;
    }

    .hero-section {
      min-height: 100vh;
      background: url('https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80');
      background-size: cover;
      background-position: center;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #fff;
      padding: 96px 2rem 2rem;
      position: relative;
    }

    .hero-section::before {
      content: '';
      position: absolute;
      inset: 0;
      background: #00000080;
      z-index: 1;
    }

    .hero-content {
      position: relative;
      z-index: 2;
      max-width: 800px;
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
      /* Override global heading color for consistent readability on hero overlay. */
      color: #ffffff;
      animation: slideUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) backwards;
    }

    .hero-content span {
      display: block;
      font-size: 1.2rem;
      margin-bottom: 0.25rem;
      animation: slideUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) backwards;
      animation-delay: 0.15s;
    }

    .hero-content p {
      font-size: 1.2rem;
      margin-bottom: 2rem;
      animation: slideUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) backwards;
      animation-delay: 0.3s;
    }

    .hero-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .cta-button {
      padding: 1rem 2.5rem;
      color: #fff;
      border: none;
      border-radius: 25px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      justify-content: center;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.12);
    }

    .hero-email-btn {
      background-color: var(--secondary-color);
      animation: slideUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) backwards;
      animation-delay: 0.45s;
    }

    .hero-whatsapp-btn {
      background-color: #25d366;
      animation: slideUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) backwards;
      animation-delay: 0.6s;
    }

    .cta-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);
    }

    .section-title {
      text-align: center;
      margin-bottom: 3rem;
    }

    .section-title h2 {
      font-size: 2.5rem;
      color: var(--primary-color);
      margin-bottom: 1rem;
    }

    .section-title p {
      color: #666;
      font-size: 1.1rem;
    }

    .services-section,
    .about-section,
    .contact-section,
    .team-section,
    .clients-section,
    .gallery-section {
      padding: var(--section-padding);
      background-color: #fff;
    }

    .team-section {
      background-color: var(--light-bg);
    }

    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .Cards-contain,
    .team-card {
      background-color: #fff;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 4px 6px #0000001a;
    }

    .card-image,
    .team-image {
      height: 200px;
      overflow: hidden;
    }

    .card-image img,
    .team-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .card-content,
    .team-info {
      padding: 1.5rem;
    }

    .card-content h2,
    .team-info h3 {
      color: var(--primary-color);
      margin-bottom: 1rem;
    }

    .card-content p {
      color: #666;
      line-height: 1.6;
    }

    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .team-role {
      color: var(--accent-color);
      font-weight: 500;
      font-size: 1rem;
    }

    .about-content {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      align-items: center;
    }

    .about-image img {
      width: 100%;
      height: auto;
      border-radius: 10px;
      box-shadow: 0 4px 6px #0000001a;
    }

    .about-text h3 {
      color: var(--primary-color);
      margin: 1.5rem 0 1rem;
      font-size: 1.5rem;
    }

    .about-text p {
      color: #666;
      line-height: 1.6;
      margin-bottom: 1rem;
    }

    .about-text ul {
      list-style: none;
      padding: 0;
    }

    .about-text li {
      color: #666;
      margin-bottom: 0.5rem;
      padding-left: 1.5rem;
      position: relative;
    }

    .about-text li::before {
      content: '✓';
      color: var(--accent-color);
      position: absolute;
      left: 0;
    }

    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .gallery-feature {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.5rem;
      align-items: center;
    }

    .gallery-feature-media {
      position: relative;
      overflow: hidden;
      border-radius: 14px;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.14);
      background: #fff;
      min-height: 360px;
      display: flex;
    }

    .gallery-feature-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transform: scale(1.01);
    }

    .gallery-feature-media-sheen {
      position: absolute;
      inset: 0;
      background: linear-gradient(120deg, transparent 0%, rgba(255, 255, 255, 0.28) 50%, transparent 100%);
      transform: translateX(-60%);
      opacity: 0.8;
      animation: sheenSlide 3.2s ease-in-out infinite;
      pointer-events: none;
    }

    @keyframes sheenSlide {
      0% { transform: translateX(-60%); }
      50% { transform: translateX(10%); }
      100% { transform: translateX(60%); }
    }

    .gallery-feature-content h3 {
      color: var(--primary-color);
      font-size: 1.9rem;
      font-weight: 800;
      margin: 0 0 0.8rem;
    }

    .gallery-feature-content p {
      color: #666;
      line-height: 1.7;
      margin-bottom: 1.6rem;
    }

    .gallery-open-btn {
      background: linear-gradient(135deg, var(--accent-color), var(--secondary-color));
    }

    .gallery-open-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 18px rgba(231, 76, 60, 0.25);
    }

    .gallery-item {
      position: relative;
      overflow: hidden;
      border-radius: 10px;
      cursor: pointer;
      height: 240px;
      box-shadow: 0 4px 6px #0000001a;
      border: none;
      padding: 0;
    }

    .gallery-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .gallery-overlay {
      position: absolute;
      inset: 0;
      background: #000000b3;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
      color: #fff;
      font-size: 2rem;
    }

    .gallery-item:hover .gallery-overlay {
      opacity: 1;
    }

    .clients-section {
      min-height: 60vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    .scroller-container {
      width: 100%;
      max-width: 1000px;
      position: relative;
      height: 400px;
      overflow: hidden;
    }

    .scroller {
      display: flex;
      gap: 20px;
      position: absolute;
      left: 0;
      animation: slide 30s linear infinite;
    }

    .clients-section .card {
      width: 280px;
      height: 400px;
      flex-shrink: 0;
      transition: transform 0.3s ease;
    }

    .clients-section .card-image {
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 15px;
      box-shadow: 0 10px 20px #0000004d;
      background: #fff;
      padding: 30px;
    }

    .contact-section {
      position: relative;
      overflow: visible;
    }

    .contact-container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      position: relative;
      z-index: 1;
    }

    .contact-info {
      display: grid;
      gap: 2rem;
      position: relative;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      padding: 1rem;
      border-radius: 5px;
      overflow: visible;
      border: none;
      background: transparent;
      color: inherit;
      text-align: left;
    }

    .clickable-location {
      cursor: pointer;
    }

    .clickable-location:active {
      transform: translate(8px) scale(0.98);
    }

    .info-item i {
      font-size: 2rem;
      color: var(--accent-color);
      margin-bottom: 1rem;
    }

    .info-item h3 {
      color: var(--primary-color);
      margin-bottom: 0.5rem;
    }

    .info-item p {
      color: var(--text-color);
      line-height: 1.65;
      margin: 0;
    }

    .info-item p + p {
      margin-top: 0.35rem;
    }

    .info-item a {
      color: inherit;
      text-decoration: none;
      transition: color 0.2s ease;
    }

    .info-item a:hover {
      color: var(--accent-color);
    }

    .clickable-location .location-hint {
      margin-top: 0.5rem;
      font-size: 0.85rem;
      color: var(--accent-color);
      font-weight: 600;
    }

    .clickable-location:hover .location-hint {
      text-decoration: underline;
    }

    .map-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1600;
      background: rgba(0, 0, 0, 0.72);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
      animation: fadeIn 0.25s ease;
    }

    .map-modal {
      width: min(900px, 100%);
      max-height: min(90vh, 820px);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      background: #ffffff;
      border-radius: 16px;
      box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.08);
      animation: zoomIn 0.25s ease;
    }

    .map-modal-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
      padding: 1rem 1.25rem;
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);
      background: rgba(255, 255, 255, 0.92);
    }

    .map-modal-heading h3 {
      margin: 0 0 0.35rem;
      font-size: 1.25rem;
      font-weight: 800;
      color: var(--primary-color);
    }

    .map-modal-address {
      margin: 0;
      color: #475467;
      font-size: 0.95rem;
      line-height: 1.5;
    }

    .close-map-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border-radius: 999px;
      border: 1px solid rgba(0, 0, 0, 0.08);
      background: rgba(255, 255, 255, 0.7);
      color: #0f172a;
      cursor: pointer;
      flex-shrink: 0;
      transition: transform 0.2s ease, background 0.2s ease;
    }

    .close-map-btn:hover {
      transform: translateY(-1px);
      background: rgba(255, 255, 255, 0.95);
    }

    .map-modal iframe {
      width: 100%;
      height: min(52vh, 480px);
      min-height: 280px;
      border: 0;
      flex: 1;
    }

    .map-modal-footer {
      padding: 0.9rem 1.25rem 1.15rem;
      border-top: 1px solid rgba(0, 0, 0, 0.06);
      background: #fff;
    }

    .map-external-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--accent-color);
      font-weight: 600;
      text-decoration: none;
      transition: color 0.2s ease;
    }

    .map-external-link:hover {
      color: var(--hover-color);
      text-decoration: underline;
    }

    .contact-form {
      display: grid;
      gap: 1.5rem;
    }

    .form-group input,
    .form-group textarea {
      width: 100%;
      padding: 1rem;
      border: 2px solid #ddd;
      border-radius: 5px;
      font-size: 1rem;
      background-color: #fff;
      color: #333;
      display: block;
      visibility: visible;
      opacity: 1;
    }

    .form-group textarea {
      height: 150px;
      min-height: 150px;
      resize: vertical;
    }

    .form-group input::placeholder,
    .form-group textarea::placeholder {
      color: #999;
      opacity: 1;
    }

    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: var(--accent-color);
      box-shadow: 0 0 5px #f39c124d;
    }

    .contact-buttons {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .submit-email-btn,
    .whatsapp-btn {
      padding: 1rem 2.5rem;
      color: #fff;
      border: none;
      border-radius: 25px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      justify-content: center;
      flex: 1;
      min-width: 200px;
      transition: all 0.3s ease;
    }

    .submit-email-btn {
      background-color: var(--secondary-color);
    }

    .whatsapp-btn {
      background-color: #25d366;
    }

    .submit-email-btn:hover,
    .whatsapp-btn:hover {
      transform: translateY(-2px);
    }

    footer {
      background-color: var(--primary-color);
      color: #fff;
      padding: 3rem 2rem 1rem;
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    /* Override global h4 theme color (h4 is styled in src/app.css). */
    .footer-section h4 {
      color: #ffffff;
    }

    .footer-section h4 {
      font-size: 1.2rem;
      margin-bottom: 1.5rem;
      position: relative;
    }

    .footer-section h4::after {
      content: '';
      position: absolute;
      width: 50px;
      height: 2px;
      background-color: var(--accent-color);
      bottom: -8px;
      left: 0;
    }

    .footer-section ul {
      list-style: none;
    }

    .footer-section ul li {
      margin-bottom: 0.8rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .footer-section a {
      color: #ddd;
      text-decoration: none;
      transition: color 0.2s ease, text-decoration-color 0.2s ease;
    }

    .footer-section a:hover {
      color: var(--accent-color);
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .footer-section a:focus-visible {
      color: var(--accent-color);
      text-decoration: underline;
      text-underline-offset: 3px;
      outline: 2px solid var(--accent-color);
      outline-offset: 2px;
    }

    .social-links {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
      flex-wrap: wrap;
    }

    .social-links button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 45px;
      height: 45px;
      border: none;
      background-color: #ffffff1a;
      border-radius: 50%;
      color: #fff;
      font-size: 1.2rem;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    .social-links button:hover {
      transform: translateY(-4px) scale(1.1);
      color: #ffffff;
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
    }

    .social-links button.facebook:hover {
      background-color: #1877f2;
    }

    .social-links button.instagram:hover {
      background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%,#d6249f 60%,#285aeb 90%);
    }

    .social-links button.x-twitter:hover {
      background-color: #111111;
    }

    .social-links button.whatsapp:hover {
      background-color: #25d366;
    }

    .social-links button.tiktok:hover {
      background-color: #010101;
      box-shadow: 0 8px 16px rgba(255, 0, 80, 0.25), 0 8px 16px rgba(0, 242, 254, 0.25);
    }

    .theme-line {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .language-line {
      justify-content: space-between;
    }

    .language-line label {
      color: #ddd;
    }

    .language-line select {
      min-width: 8.5rem;
      padding: 0.45rem 0.6rem;
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 0.375rem;
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
      color-scheme: dark;
    }

    .language-line select:focus {
      outline: 2px solid var(--color-accent);
      outline-offset: 1px;
    }

    .language-line option {
      background: var(--color-sidebar);
      color: #fff;
    }

    .footer-theme-toggle {
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 2rem;
      color: #fff;
      padding: 0.5rem;
      background: transparent;
      border: none;
    }

    .footer-theme-toggle img {
      width: 28px;
      height: 28px;
    }

    .copyright {
      text-align: center;
      margin-top: 3rem;
      padding-top: 1rem;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 2rem;
      flex-wrap: wrap;
    }

    .lightbox {
      position: fixed;
      inset: 0;
      background: #000000e6;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2000;
      animation: fadeIn 0.3s ease;
      padding: 1rem;
    }

    .gallery-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1500;
      background: rgba(0, 0, 0, 0.72);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
      animation: fadeIn 0.25s ease;
    }

    .gallery-modal {
      width: min(1100px, 100%);
      max-height: min(86vh, 900px);
      overflow: auto;
      background: #ffffff;
      border-radius: 16px;
      box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }

    :global([data-theme='dark']) .gallery-modal {
      background: #0b1220;
      border-color: rgba(255, 255, 255, 0.08);
    }

    .gallery-modal-header {
      position: sticky;
      top: 0;
      z-index: 1;
      padding: 1rem 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    }

    :global([data-theme='dark']) .gallery-modal-header {
      background: rgba(11, 18, 32, 0.85);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .gallery-modal-header h3 {
      margin: 0;
      font-size: 1.2rem;
      font-weight: 800;
      color: var(--primary-color);
    }

    :global([data-theme='dark']) .gallery-modal-header h3 {
      color: #e5e7eb;
    }

    .close-gallery-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border-radius: 999px;
      border: 1px solid rgba(0, 0, 0, 0.08);
      background: rgba(255, 255, 255, 0.7);
      color: #0f172a;
      cursor: pointer;
      transition: transform 0.2s ease, background 0.2s ease;
    }

    :global([data-theme='dark']) .close-gallery-btn {
      background: rgba(255, 255, 255, 0.06);
      border-color: rgba(255, 255, 255, 0.14);
      color: #e5e7eb;
    }

    .close-gallery-btn:hover {
      transform: translateY(-1px);
      background: rgba(255, 255, 255, 0.95);
    }

    .gallery-modal-grid {
      padding: 1rem;
      max-width: none;
      margin: 0;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    }

    .gallery-modal .gallery-item {
      height: 220px;
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.08);
    }

    .lightbox-content {
      position: relative;
      max-width: 90%;
      max-height: 90%;
      animation: zoomIn 0.3s ease;
    }

    .lightbox-content img {
      max-width: 100%;
      max-height: 90vh;
      border-radius: 10px;
      box-shadow: 0 10px 40px #00000080;
    }

    .close-lightbox {
      position: absolute;
      top: -40px;
      right: 0;
      color: #fff;
      background: transparent;
      border: none;
      cursor: pointer;
    }

    .fade-card {
      animation: slideUp 0.45s ease both;
    }

    .gallery-section .section-title p {
      margin-bottom: 0;
    }

    .mobile-menu-toggle {
      width: 45px;
      height: 45px;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: 999px;
      cursor: pointer;
      padding: 0;
      color: var(--color-heading);
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(10px);
      transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
    }

    .mobile-menu-toggle:hover {
      transform: translateY(-1px);
      background: var(--color-bg);
      border-color: var(--color-accent);
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slide {
      from { transform: translate(0); }
      to { transform: translate(-1800px); }
    }

    @keyframes zoomIn {
      from { transform: scale(0.8); }
      to { transform: scale(1); }
    }

    @media (max-width: 1024px) {
      .site-header {
        padding: 1rem 2rem;
      }

      .cards,
      .team-grid,
      .gallery-grid,
      .footer-content {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .site-header {
        padding: 1rem 1.5rem;
        flex-wrap: wrap;
      }

      .logo-text {
        min-width: 0;
      }

      .logo-title {
        font-size: 1.05rem;
      }

      .logo-mark {
        width: 40px;
        height: 40px;
      }

      .main-nav {
        display: none;
      }

      .desktop-nav-links {
        display: none;
      }

      .mobile-menu-panel.mobile-nav-open {
        display: flex;
        flex-direction: column;
        gap: 0;
        position: fixed;
        top: 0;
        left: 0;
        width: min(84vw, var(--sidebar-width));
        max-width: 100%;
        height: 100dvh;
        background: var(--color-surface);
        box-shadow: var(--shadow-lg);
        transition: transform 0.25s ease;
        z-index: 1200;
        padding: 0;
        border-right: 1px solid var(--color-border);
        animation: fadeIn 0.2s ease;
      }

      .mobile-menu-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        border-bottom: 1px solid var(--color-border);
        width: 100%;
        padding: 1.15rem 1rem 0.95rem;
      }

      .mobile-menu-header-brand {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
      }

      .mobile-menu-eyebrow {
        color: var(--color-text-muted);
        letter-spacing: 0.08em;
        text-transform: uppercase;
        font-size: 0.65rem;
        font-weight: 700;
      }

      .mobile-menu-title {
        margin: 0;
        font-size: 1rem;
        color: var(--color-heading);
        font-weight: 700;
      }

      .mobile-close-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: transparent;
        border: 1px solid var(--color-border);
        border-radius: 999px;
        color: var(--color-heading);
        width: 40px;
        height: 40px;
        cursor: pointer;
        transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
      }

      .mobile-close-btn:hover {
        color: var(--color-accent);
        border-color: var(--color-accent);
        background: var(--color-bg);
      }

      .mobile-menu-links {
        display: grid;
        gap: 0.35rem;
        width: 100%;
        padding: 0.9rem 0.75rem;
      }

      .mobile-menu-panel .nav-link {
        width: 100%;
        padding: 0.82rem 0.85rem;
        border-radius: 10px;
        border: 1px solid transparent;
        color: var(--color-text);
        text-align: left;
        font-weight: 500;
        font-size: 0.97rem;
        justify-content: flex-start;
      }

      .mobile-menu-panel .nav-link:hover {
        background: var(--color-bg);
        border-color: var(--color-border);
        color: var(--color-accent);
        transform: none;
      }

      .menu-item-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        font-size: 0.95rem;
        color: var(--color-text-muted);
      }

      .mobile-menu-footer {
        display: block;
        margin-top: auto;
        border-top: 1px solid var(--color-border);
        padding: 0.9rem 1rem 1.1rem;
      }

      .login-btn {
        display: none;
      }

      .login-btn.login-mobile-link {
        display: inline-flex;
        width: 100%;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
        background: var(--color-accent);
        color: var(--color-on-brand);
        border: none;
        padding: 0.9rem 1rem;
      }

      .mobile-menu-toggle {
        display: flex;
      }

      .mobile-menu-backdrop.active {
        display: block;
        position: fixed;
        inset: 0;
        background: var(--color-overlay);
        z-index: 1100;
        border: none;
        padding: 0;
      }

      .hero-section {
        min-height: 100vh;
        padding: 0 1.5rem;
      }

      .hero-title {
        font-size: 2rem;
      }

      .hero-content span,
      .hero-content p {
        font-size: 1rem;
      }

      .hero-buttons {
        flex-direction: column;
        width: 100%;
        gap: 0.8rem;
      }

      .hero-buttons button {
        width: 100%;
        padding: 0.9rem 1.5rem;
        font-size: 1rem;
      }

      .section-title h2 {
        font-size: 1.8rem;
      }

      .section-title p {
        font-size: 1rem;
      }

      .services-section,
      .about-section,
      .contact-section,
      .team-section,
      .clients-section,
      .gallery-section {
        padding: 3rem 1.5rem;
      }

      .cards,
      .team-grid,
      .gallery-grid,
      .contact-container,
      .about-content,
      .footer-content {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .team-image {
        height: 250px;
      }

      .gallery-item {
        height: 200px;
      }

      .contact-container {
        gap: 2rem;
      }

      .map-modal iframe {
        min-height: 220px;
        height: 45vh;
      }

      .contact-buttons {
        flex-direction: column;
      }

      .submit-email-btn,
      .whatsapp-btn {
        width: 100%;
        min-width: 100%;
      }

      .cta-button {
        padding: 0.9rem 2rem;
        font-size: 1rem;
      }

      .social-links {
        justify-content: center;
      }

      .social-links button {
        width: 40px;
        height: 40px;
        font-size: 1rem;
      }

      .scroller-container {
        height: 300px;
        max-width: 100%;
      }

      .clients-section .card {
        width: 200px;
        height: 300px;
      }

      .clients-section .card-image {
        padding: 20px;
      }

      .scroller {
        animation: slide 15s linear infinite;
      }
    }

    @media (max-width: 900px) {
      .gallery-feature {
        grid-template-columns: 1fr;
      }

      .gallery-feature-media {
        min-height: 280px;
      }
    }

    @media (max-width: 480px) {
      .gallery-modal-grid {
        padding: 0.85rem;
      }

      .gallery-modal .gallery-item {
        height: 170px;
      }
    }

    @media (max-width: 480px) {
      .hero-content h1,
      .hero-title {
        font-size: 1.8rem;
      }

      .section-title h2 {
        font-size: 1.5rem;
      }

      .section-title p {
        font-size: 0.9rem;
      }

      .card-content h2 {
        font-size: 1.3rem;
      }

      .card-content p,
      .team-role,
      .about-text p,
      .about-text li,
      .info-item p,
      .footer-section ul li {
        font-size: 0.9rem;
      }

      .services-section,
      .about-section,
      .contact-section,
      .team-section,
      .clients-section,
      .gallery-section {
        padding: 2.5rem 1rem;
      }

      .info-item i {
        font-size: 1.5rem;
      }

      .info-item h3 {
        font-size: 1.1rem;
      }

      .form-group input,
      .form-group textarea {
        font-size: 0.9rem;
        padding: 0.8rem;
      }

      .form-group textarea {
        height: 120px;
      }

      .team-info h3 {
        font-size: 1.2rem;
      }

      .team-role {
        font-size: 0.9rem;
      }

      .scroller-container {
        height: 250px;
      }

      .clients-section .card {
        width: 180px;
        height: 250px;
      }

      .clients-section .card-image {
        padding: 15px;
      }

      .scroller-container::before,
      .scroller-container::after {
        width: 50px;
      }

      .scroller {
        animation: slide 12s linear infinite !important;
      }

      .footer-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }

    @media (max-width: 360px) {
      .nav-link,
      .footer-section ul li,
      .submit-email-btn,
      .whatsapp-btn {
        font-size: 0.8rem;
      }

      .hero-title {
        font-size: 1.6rem;
      }

      .mobile-menu-toggle {
        width: 42px;
        height: 42px;
      }
    }

    :global([data-theme='dark']) .landing {
      background-color: var(--color-bg);
      color: var(--color-text);
    }

    :global([data-theme='dark']) .services-section,
    :global([data-theme='dark']) .about-section,
    :global([data-theme='dark']) .contact-section,
    :global([data-theme='dark']) .clients-section,
    :global([data-theme='dark']) .gallery-section {
      background-color: var(--color-bg);
    }

    :global([data-theme='dark']) .team-section {
      background-color: var(--color-surface);
    }

    :global([data-theme='dark']) .Cards-contain,
    :global([data-theme='dark']) .team-card,
    :global([data-theme='dark']) .gallery-item {
      background-color: #2a2a2a;
      color: var(--text-color);
    }

    :global([data-theme='dark']) .map-modal {
      background: #0b1220;
      border-color: rgba(255, 255, 255, 0.08);
    }

    :global([data-theme='dark']) .map-modal-header,
    :global([data-theme='dark']) .map-modal-footer {
      background: rgba(11, 18, 32, 0.95);
      border-color: rgba(255, 255, 255, 0.08);
    }

    :global([data-theme='dark']) .map-modal-heading h3 {
      color: #f2f4f7;
    }

    :global([data-theme='dark']) .map-modal-address {
      color: #d0d5dd;
    }

    :global([data-theme='dark']) .close-map-btn {
      background: rgba(255, 255, 255, 0.06);
      border-color: rgba(255, 255, 255, 0.14);
      color: #e5e7eb;
    }

    :global([data-theme='dark']) .section-title h2,
    :global([data-theme='dark']) .card-content h2,
    :global([data-theme='dark']) .team-info h3,
    :global([data-theme='dark']) .about-text h3,
    :global([data-theme='dark']) .info-item h3 {
      color: var(--text-color);
    }

    :global([data-theme='dark']) .section-title p,
    :global([data-theme='dark']) .card-content p,
    :global([data-theme='dark']) .about-text p,
    :global([data-theme='dark']) .about-text li,
    :global([data-theme='dark']) .footer-section ul li,
    :global([data-theme='dark']) .copyright {
      color: #b0b0b0;
    }

    :global([data-theme='dark']) .info-item p,
    :global([data-theme='dark']) .info-item a {
      color: rgba(242, 244, 247, 0.92);
    }

    :global([data-theme='dark']) .form-group input,
    :global([data-theme='dark']) .form-group textarea {
      background-color: #2a2a2a;
      color: #e0e0e0;
      border-color: #666;
    }

    :global([data-theme='dark']) .form-group input::placeholder,
    :global([data-theme='dark']) .form-group textarea::placeholder {
      color: #999;
    }

    :global([data-theme='dark']) .footer-theme-toggle,
    :global([data-theme='dark']) .social-links button,
    :global([data-theme='dark']) .footer-theme-toggle {
      color: #fff;
    }

    /* --- Reviews Section Styles --- */
    .write-review-invite-card {
      background-color: var(--light-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: 2.5rem 2rem;
      text-align: center;
      box-shadow: var(--shadow-md);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.25rem;
      transition: all 0.3s ease;
    }

    .write-review-invite-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-lg);
      border-color: var(--accent-color);
    }

    .invite-icon {
      font-size: 2.5rem;
      color: var(--accent-color);
      margin-bottom: 0.5rem;
      animation: pulse 2s infinite ease-in-out;
    }

    .write-review-invite-card h3 {
      font-size: 1.5rem;
      margin: 0;
      color: var(--color-heading);
    }

    .write-review-invite-card p {
      font-size: 0.95rem;
      color: var(--color-text-muted);
      line-height: 1.6;
      margin: 0;
      max-width: 24rem;
    }

    .invite-btn {
      width: 100%;
      max-width: 200px;
      padding: 0.8rem 1.5rem;
      font-weight: 700;
    }

    .form-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      margin-bottom: 0.25rem;
    }

    .close-form-btn {
      background: transparent;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-full);
      color: var(--color-text-muted);
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .close-form-btn:hover {
      color: var(--color-accent);
      border-color: var(--color-accent);
      background-color: var(--color-accent-muted);
    }

    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.08); }
      100% { transform: scale(1); }
    }

    :global(body.reviews-modal-open) {
      overflow: hidden;
    }

    .reviews-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1500;
      background: rgba(0, 0, 0, 0.72);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
      animation: fadeIn 0.25s ease;
    }

    .reviews-modal {
      width: min(1000px, 100%);
      max-height: min(90vh, 850px);
      background: #ffffff;
      border-radius: 16px;
      box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }

    :global([data-theme='dark']) .reviews-modal {
      background: #0b1220;
      border-color: rgba(255, 255, 255, 0.08);
    }

    .reviews-modal-header {
      padding: 1.25rem 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    }

    :global([data-theme='dark']) .reviews-modal-header {
      background: rgba(11, 18, 32, 0.85);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .reviews-modal-header h3 {
      margin: 0;
      font-size: 1.4rem;
      font-weight: 800;
      color: var(--primary-color);
    }

    :global([data-theme='dark']) .reviews-modal-header h3 {
      color: #e5e7eb;
    }

    .close-reviews-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border-radius: 999px;
      border: 1px solid rgba(0, 0, 0, 0.08);
      background: rgba(255, 255, 255, 0.7);
      color: var(--text-color);
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .close-reviews-btn:hover {
      background: rgba(0, 0, 0, 0.05);
      transform: scale(1.05);
    }

    :global([data-theme='dark']) .close-reviews-btn {
      border-color: rgba(255, 255, 255, 0.1);
      background: rgba(255, 255, 255, 0.05);
      color: #e5e7eb;
    }

    :global([data-theme='dark']) .close-reviews-btn:hover {
      background: rgba(255, 255, 255, 0.15);
    }

    .reviews-modal-body {
      padding: 2.5rem 2rem;
      overflow-y: auto;
      flex: 1;
    }

    .reviews-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 2.5rem;
    }

    .reviews-summary-card {
      background: linear-gradient(135deg, var(--light-bg), color-mix(in srgb, var(--light-bg) 75%, var(--accent-color) 25%));
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: 2rem;
      box-shadow: var(--shadow-md);
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .reviews-summary-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
    }

    .avg-rating-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
    }

    .avg-num {
      font-size: 3.5rem;
      font-weight: 800;
      color: var(--color-heading);
      line-height: 1;
    }

    .avg-meta-info {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.25rem;
    }

    .avg-stars {
      display: flex;
      gap: 0.2rem;
    }

    .avg-stars :global(svg) {
      transition: transform 0.2s ease;
    }

    .avg-stars:hover :global(svg) {
      transform: scale(1.15);
    }

    .review-count {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--color-text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .reviews-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2.5rem;
    }

    @media (min-width: 992px) {
      .reviews-grid {
        grid-template-columns: 3fr 2fr;
        align-items: start;
      }
    }

    .reviews-list {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      max-height: 650px;
      overflow-y: auto;
      padding-right: 0.5rem;
    }

    /* Elegant custom scrollbar for reviews list */
    .reviews-list::-webkit-scrollbar {
      width: 6px;
    }
    .reviews-list::-webkit-scrollbar-track {
      background: transparent;
    }
    .reviews-list::-webkit-scrollbar-thumb {
      background-color: var(--color-border);
      border-radius: var(--radius-full);
    }

    .review-card {
      background-color: var(--light-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      padding: 1.5rem;
      box-shadow: var(--shadow-sm);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      animation: fadeInUp 0.4s ease forwards;
    }

    .review-card:hover {
      transform: translateX(4px);
      border-color: var(--accent-color);
      box-shadow: var(--shadow-md);
    }

    .review-card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 0.75rem;
    }

    .reviewer-meta {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }

    .reviewer-name {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--color-heading);
    }

    .review-date {
      font-size: 0.8rem;
      color: var(--color-text-muted);
    }

    .review-rating-stars {
      display: flex;
      gap: 0.1rem;
    }

    .review-text {
      font-size: 0.95rem;
      color: var(--text-color);
      line-height: 1.6;
      word-break: break-word;
    }

    .empty-reviews {
      text-align: center;
      padding: 3rem 1.5rem;
      border: 2px dashed var(--color-border);
      border-radius: var(--radius-md);
      color: var(--color-text-muted);
      font-weight: 500;
      font-size: 1.1rem;
      background: var(--light-bg);
    }

    .reviews-form-wrapper {
      position: sticky;
      top: 100px;
    }

    .review-form-card {
      background-color: var(--light-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: 2rem;
      box-shadow: var(--shadow-md);
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .review-form-card h3 {
      font-size: 1.5rem;
      color: var(--color-heading);
      margin: 0;
    }

    .form-instructions {
      font-size: 0.9rem;
      color: var(--color-text-muted);
      margin: -0.75rem 0 0.5rem 0;
    }

    .form-field {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .field-label {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--color-heading);
    }

    .review-input,
    .review-textarea {
      width: 100%;
      padding: 0.75rem 1rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-border);
      background-color: var(--light-bg);
      color: var(--text-color);
      font-family: inherit;
      font-size: 0.95rem;
      transition: all 0.2s ease;
    }

    .review-input:focus,
    .review-textarea:focus {
      outline: none;
      border-color: var(--accent-color);
      box-shadow: 0 0 0 3px var(--color-accent-muted);
    }

    .star-rating-selector {
      display: flex;
      gap: 0.4rem;
    }

    .star-select-btn {
      background: transparent;
      border: none;
      padding: 0.2rem;
      cursor: pointer;
      border-radius: var(--radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.15s ease;
    }

    .star-select-btn:hover {
      transform: scale(1.2);
    }

    .star-select-btn:active {
      transform: scale(0.9);
    }

    :global(.star-filled) {
      color: var(--accent-color) !important;
      fill: var(--accent-color);
    }

    :global(.star-empty) {
      color: var(--color-border) !important;
      fill: transparent;
    }

    .submit-review-btn {
      width: 100%;
      padding: 0.85rem;
      background-color: var(--accent-color);
      color: var(--color-on-brand);
      border: none;
      border-radius: var(--radius-md);
      font-size: 0.95rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      box-shadow: var(--shadow-sm);
    }

    .submit-review-btn:hover:not(:disabled) {
      background-color: var(--hover-color);
      transform: translateY(-1px);
      box-shadow: var(--shadow-md);
    }

    .submit-review-btn:active:not(:disabled) {
      transform: translateY(0);
    }

    .submit-review-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    /* --- Dark Mode and Responsive Adjustments --- */


    :global([data-theme='dark']) .review-card,
    :global([data-theme='dark']) .review-form-card,
    :global([data-theme='dark']) .write-review-invite-card,
    :global([data-theme='dark']) .empty-reviews {
      background-color: var(--light-bg);
      border-color: var(--color-border);
    }

    :global([data-theme='dark']) .review-input,
    :global([data-theme='dark']) .review-textarea {
      background-color: rgba(255, 255, 255, 0.03);
      color: var(--text-color);
      border-color: var(--color-border);
    }

    :global([data-theme='dark']) .reviewer-name {
      color: var(--color-heading);
    }

    :global([data-theme='dark']) :global(.star-empty) {
      color: var(--color-border) !important;
    }

    @media (max-width: 768px) {
      .reviews-modal-body {
        padding: 1.5rem 1rem;
      }

      .reviews-summary-card {
        padding: 1.5rem;
      }

      .avg-num {
        font-size: 2.75rem;
      }

      .review-card {
        padding: 1.25rem;
      }

      .review-card-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.35rem;
      }

      .review-rating-stars {
        margin-top: 0.15rem;
      }

      .review-form-card {
        padding: 1.5rem;
      }
    }
  </style>
