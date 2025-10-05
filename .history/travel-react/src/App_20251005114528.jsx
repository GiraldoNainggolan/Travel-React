import React, { useEffect, useRef, useState } from 'react'
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import ScrollReveal from 'scrollreveal'

// Constants for better maintainability
const LOADER_DELAY = 1500
const SCROLL_THRESHOLD = 200
const HERO_SLIDES = [
  { type: 'image', src: '/images/pic-1.jpg', alt: 'Beautiful travel destination' },
  { type: 'image', src: '/images/pic-5.jpg', alt: 'Scenic landscape for travelers' },
  { type: 'image', src: '/images/hero-3.jpg', alt: 'Adventure travel destination' },
  { type: 'image', src: '/images/pic-6.jpg', alt: 'Exotic travel location' },
  { 
    type: 'video', 
    sources: [
      { src: '/images/video-2.mp4', type: 'video/mp4' },
      { src: '/images/video-2.webm', type: 'video/webm' }
    ],
    alt: 'Travel adventure video'
  },
  { 
    type: 'video', 
    sources: [
      { src: '/images/video-3.mp4', type: 'video/mp4' },
      { src: '/images/video-3.webm', type: 'video/webm' }
    ],
    alt: 'Destination highlights video'
  },
  { 
    type: 'video', 
    sources: [
      { src: '/images/video-1.mp4', type: 'video/mp4' },
      { src: '/images/video-1.webm', type: 'video/webm' }
    ],
    alt: 'Travel experience video'
  }
]

const TRIP_IMAGES = [
  '/images/vert-1.jpg', '/images/vert-2.jpg', '/images/vert-3.jpg',
  '/images/vert-4.jpg', '/images/vert-5.jpg', '/images/vert-6.jpg', '/images/vert-7.jpg'
]

const Loader = () => (
  <div className="loader">
    <img src="/images/preloader.gif" alt="loading" />
  </div>
)

const NavBar = ({ onLinkClick }) => {
  const [open, setOpen] = useState(false)
  const [fixed, setFixed] = useState(false)
  
  const navigationItems = [
    { id: 'header', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'service', label: 'Service' },
    { id: 'trips', label: 'Trips' },
    { id: 'contact', label: 'Contact' }
  ]

  useEffect(() => {
    const onScroll = () => setFixed(window.pageYOffset > 200)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (e, id) => {
    e.preventDefault()
    const nav = document.querySelector('.navigation')
    const navHeight = nav?.getBoundingClientRect().height || 0
    const el = document.getElementById(id)
    if (el) {
      const top = el.offsetTop - navHeight
      window.scrollTo({ top, left: 0, behavior: 'smooth' })
    }
    setOpen(false)
    onLinkClick?.(id)
  }

  const toggleMenu = () => setOpen(prev => !prev)

  return (
    <div className={`navigation ${fixed ? 'fix' : ''}`}>
      <nav className="nav d-flex">
        <div className="logo">
          <a href="/" aria-label="Travel Website Home">
            <img src="/images/logo.png" alt="Travel Website Logo" />
          </a>
        </div>
        <ul className={`nav-list d-flex ${open ? 'open' : ''}`}>
          {navigationItems.map(({ id, label }) => (
            <li className="nav-item" key={id}>
              <a 
                href={`#${id}`} 
                className="nav-link" 
                onClick={(e) => handleClick(e, id)}
                aria-label={`Navigate to ${label} section`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#" className="btn sign-up" aria-label="Sign up for account">
          Sign Up
        </a>
        <button 
          className="hamburger" 
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <i className="bx bx-menu-alt-left" />
        </button>
      </nav>
    </div>
  )
}

const Header = () => {
  const prevRef = useRef(null)
  const nextRef = useRef(null)

  const renderSlide = (slide, index) => (
    <SwiperSlide key={index}>
      {slide.type === 'image' ? (
        <img src={slide.src} alt={slide.alt} />
      ) : (
        <video muted loop autoPlay>
          {slide.sources.map((source, idx) => (
            <source key={idx} src={source.src} type={source.type} />
          ))}
        </video>
      )}
    </SwiperSlide>
  )

  return (
    <header className="header" id="header">
      <NavBar />
      <div className="swiper-container slider-1">
        <Swiper
          modules={[Navigation, Autoplay]}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          loop
          onInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current
            swiper.params.navigation.nextEl = nextRef.current
            swiper.navigation.init()
            swiper.navigation.update()
          }}
        >
          {HERO_SLIDES.map(renderSlide)}
        </Swiper>
      </div>
      <div className="content">
        <h1>Get Ready for <br/> Lifetime Journey</h1>
        <a href="#about" className="btn" aria-label="Learn more about our services">
          Get Started
        </a>
      </div>
      <div className="arrows d-flex">
        <button 
          className="swiper-prev d-flex" 
          ref={prevRef}
          aria-label="Previous slide"
        >
          <i className="bx bx-chevron-left swiper-icon"></i>
        </button>
        <button 
          className="swiper-next d-flex" 
          ref={nextRef}
          aria-label="Next slide"
        >
          <i className="bx bx-chevron-right swiper-icon"></i>
        </button>
      </div>
    </header>
  )
}

const About = () => {
  const nextRef = useRef(null)
  const prevRef = useRef(null)
  return (
    <section className="section about" id="about">
      <div className="row container">
        <div className="col">
          <div className="title"><h1>About Us</h1></div>
          <p>
            Our team consists of seasoned travel professionals who possess an intimate knowledge of destinations across the globe. We leverage our extensive network and firsthand experience to design journeys that are not only inspiring but also flawlessly executed. We believe that peace of mind is the ultimate luxury, and we are committed to ensuring every aspect of your trip is handled with the utmost care and precision.
          </p>
          <a href="#" className="btn">Know more</a>
        </div>
        <div className="col">
          <div className="swiper-container slider-2">
            <Swiper
              modules={[Navigation]}
              onInit={(swiper)=>{
                swiper.params.navigation.nextEl = nextRef.current
                swiper.params.navigation.prevEl = prevRef.current
                swiper.navigation.init(); swiper.navigation.update()
              }}
            >
              <SwiperSlide><img src="/images/pic-5.jpg" alt="about" /></SwiperSlide>
              <SwiperSlide>
                <video muted loop autoPlay>
                  <source src="/images/video-3.mp4" type="video/mp4" />
                  <source src="/images/video-3.webm" type="video/webm" />
                </video>
              </SwiperSlide>
              <SwiperSlide><img src="/images/hero-3.jpg" alt="about" /></SwiperSlide>
            </Swiper>
            <div className="swiper-button-next" ref={nextRef}>
              <i className="bx bx-chevron-right swiper-icon"></i>
            </div>
            <div className="swiper-button-prev" ref={prevRef}>
              <i className="bx bx-chevron-left swiper-icon"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const Service = () => (
  <section className="section service" id="service">
    <div className="row container">
      <img src="/images/pic-1.jpg" alt="service" />
      <div className="col">
        <div className="title"><h1>How to Spend a Weekend?</h1></div>
        <p>
          See your weekend as a golden opportunity to trade your daily routine for a memorable story. Whether your perfect escape means unwinding on a serene beach, immersing yourself in the vibrant culture of a new city, or seeking thrills on an adventurous nature trail, we specialize in crafting seamless getaways. We handle all the intricate planning, leaving you free to simply recharge, discover, and create moments that matter. Your unforgettable weekend is just one click away.
        </p>
        <div className="d-flex">
          <h2>15 Days Tour</h2>
          <div className="rating">
            {Array.from({length:5}).map((_,i)=> (
              <span key={i}><i className="bx bxs-star" /></span>
            ))}
          </div>
        </div>
        <div className="d-flex">
          <h3 className="price">$7999.99</h3>
          <a href="#" className="btn">Book Now</a>
        </div>
      </div>
    </div>
  </section>
)

const Discount = () => {
  const vRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const toggle = ()=>{
    const v = vRef.current
    if (!v) return
    if (v.paused) { v.play(); setPlaying(true) } else { v.pause(); setPlaying(false) }
  }
  return (
    <section className="section discount">
      <div className="overlay">
        <video className="video" ref={vRef}>
          <source src="/images/hero-2.m4v" type="video/mp4" />
          <source src="/images/hero-2.webm" type="video/webm" />
        </video>
      </div>
      <div className="content">
        <h1>Get 15% Off On Tour <br/> Next Travel</h1>
        <a href="#" className="btn">Explore the Tour</a>
        <span className="video-control d-flex" onClick={toggle}>
          <i className={`bx ${playing ? 'bx-pause':'bx-play'}`}></i>
        </span>
      </div>
    </section>
  )
}

const Trips = () => {
  const nextRef = useRef(null)
  const prevRef = useRef(null)
  const pagiRef = useRef(null)

  return (
    <section className="section trip" id="trips">
      <div className="title">
        <h1>Plan Your <br/> Trip With Us</h1>
        <p>
          Simply fill out the form below or send us a message, and one of our travel specialists will be in touch to start the conversation
        </p>
      </div>
      <div className="row container">
        <div className="swiper-container slider-3">
          <Swiper
            modules={[Navigation, Pagination, EffectCoverflow]}
            effect="coverflow"
            grabCursor
            loop
            centeredSlides
            slidesPerView="auto"
            coverflowEffect={{ 
              rotate: 40, 
              stretch: 0, 
              depth: 100, 
              modifier: 1, 
              slideShadows: true 
            }}
            onInit={(swiper) => {
              swiper.params.navigation.nextEl = nextRef.current
              swiper.params.navigation.prevEl = prevRef.current
              swiper.params.pagination.el = pagiRef.current
              swiper.navigation.init()
              swiper.navigation.update()
              swiper.pagination.init()
              swiper.pagination.update()
            }}
          >
            {TRIP_IMAGES.map((src, idx) => (
              <SwiperSlide key={idx}>
                <img src={src} alt={`Travel destination ${idx + 1}`} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <button 
          className="custom-next d-flex" 
          ref={nextRef}
          aria-label="Next destination"
        >
          <i className="bx bx-chevron-right swiper-icon"></i>
        </button>
        <button 
          className="custom-prev d-flex" 
          ref={prevRef}
          aria-label="Previous destination"
        >
          <i className="bx bx-chevron-left swiper-icon"></i>
        </button>
        <div className="custom-pagination d-flex" ref={pagiRef}></div>
      </div>
      <div className="explore">
        <a href="#contact" className="btn" aria-label="Contact us to explore all destinations">
          Explore All
        </a>
      </div>
    </section>
  )
}

const More = () => {
  const destinations = [
    {
      image: '/images/pic-2.jpg',
      title: 'Visit to Bali',
      price: '$6000',
      alt: 'Beautiful beaches and temples of Bali, Indonesia'
    },
    {
      image: '/images/pic-3.jpg',
      title: 'Visit to Russia',
      price: '$8000',
      alt: 'Explore the cultural heritage of Russia'
    }
  ]

  return (
    <section className="section more">
      <div className="row container">
        <div className="col">
          <div className="title">
            <h1>More Places for <br/> Your Next Travel</h1>
            <p>
The world is a book, and those who do not travel read only one page. We believe your next great chapter is waiting to be written in a place you've yet to discover. From the vibrant, neon-lit streets of a bustling metropolis to the serene, untouched beauty of a remote island, our collection of destinations is your gateway to new experiences. Where will your heart take you next? Begin your journey of discovery here.
            </p>
          </div>
          <div className="tours">
            {destinations.map((destination, index) => (
              <div className="box" key={index}>
                <img src={destination.image} alt={destination.alt} />
                <h3>{destination.title}</h3>
                <h4>{destination.price}</h4>
              </div>
            ))}
          </div>
          <a href="#trips" className="btn" aria-label="Explore all available tours">
            Explore more tours now
          </a>
        </div>
        <div className="col">
          <img 
            src="/images/pic-4.jpg" 
            alt="Scenic travel destination showcasing natural beauty" 
          />
        </div>
      </div>
    </section>
  )
}

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    
    setStatus('subscribing')
    // Simulate API call
    setTimeout(() => {
      setStatus('success')
      setEmail('')
      setTimeout(() => setStatus(''), 3000)
    }, 1000)
  }

  return (
    <section className="section newsletter">
      <div className="row container">
        <div className="col">
          <h2>Subscribe to our Newsletter</h2>
          <p>
            Stay updated with the latest travel destinations, exclusive deals, 
            and travel tips delivered straight to your inbox.
          </p>
          {status === 'success' && (
            <p style={{ color: 'var(--primary)', marginTop: '1rem' }}>
              ✓ Successfully subscribed! Welcome aboard!
            </p>
          )}
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <div>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              disabled={status === 'subscribing'}
              aria-label="Email address for newsletter subscription"
            />
            <button 
              type="submit" 
              disabled={status === 'subscribing' || !email}
              aria-label="Subscribe to newsletter"
            >
              {status === 'subscribing' ? 'Subscribing...' : 'Subscribe'}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

const Contact = () => (
  <section className="section contact" id="contact">
    <div className="title">
      <h1>Contact Us</h1>
      <p>We're here to help you with all your travel needs. Whether you have a question about our trips, need assistance with a booking, or want to create a custom itinerary, our team is ready to assist.</p>
    </div>
    <div className="location container">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d151986.73738218265!2d-2.3635458403975003!3d53.47216354441132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487a4d4c5226f5db%3A0xd9be143804fe6baa!2sManchester%2C%20UK!5e0!3m2!1sen!2sgh!4v1626192589397!5m2!1sen!2sgh"
        width="600" height="550" style={{border:0}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
    </div>
  </section>
)

const Footer = () => {
  const footerData = [
    {
      title: 'Company',
      links: [
        { text: 'About Us', href: '#about' },
        { text: 'Contact Us', href: '#contact' },
        { text: 'Executive Team', href: '#' },
        { text: 'Careers', href: '#' },
        { text: 'Press Center', href: '#' }
      ]
    },
    {
      title: 'Learning Center',
      links: [
        { text: 'Travel Guide', href: '#' },
        { text: 'Destination Tips', href: '#' },
        { text: 'Safety Guidelines', href: '#' },
        { text: 'Travel Blog', href: '#' },
        { text: 'Customer Support', href: '#contact' }
      ]
    },
    {
      title: 'Partner With Us',
      links: [
        { text: 'Hotel Partners', href: '#' },
        { text: 'Tour Operators', href: '#' },
        { text: 'Travel Agents', href: '#' },
        { text: 'Affiliate Program', href: '#' },
        { text: 'Business Solutions', href: '#' }
      ]
    }
  ]

  const galleryImages = [
    { src: '/images/pic-1.jpg', alt: 'Beautiful destination 1' },
    { src: '/images/pic-2.jpg', alt: 'Beautiful destination 2' },
    { src: '/images/pic-3.jpg', alt: 'Beautiful destination 3' },
    { src: '/images/pic-4.jpg', alt: 'Beautiful destination 4' }
  ]

  return (
    <footer className="footer">
      <div className="row container">
        {footerData.map((section, idx) => (
          <div className="col" key={idx}>
            <h3>{section.title}</h3>
            {section.links.map((link, i) => (
              <a href={link.href} key={i}>
                {link.text}
              </a>
            ))}
          </div>
        ))}
        <div className="col">
          {galleryImages.map((img, i) => (
            <img key={i} src={img.src} alt={img.alt} />
          ))}
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), LOADER_DELAY)
    
    // ScrollReveal animations matching the original design
    const sr = ScrollReveal({ 
      distance: '100px', 
      duration: 2500, 
      reset: true,
      easing: 'ease-in-out'
    })
    
    // Hero section animations
    sr.reveal('.content h1, .content .btn', { 
      origin: 'top', 
      interval: 100 
    })
    
    // About section animations
    sr.reveal('.about .col h1, .about .col p, .about .col .btn', { 
      origin: 'left', 
      interval: 150 
    })
    
    // Right-side elements
    sr.reveal('.about .col:last-child, .contact .location, .more .col:last-child, .newsletter .form', { 
      origin: 'right' 
    })
    
    // Top animations
    sr.reveal('.service img, .contact .title', { 
      origin: 'top' 
    })
    
    // Bottom animations
    sr.reveal('.service .col, .trip .row', { 
      origin: 'bottom' 
    })
    
    // Left animations
    sr.reveal('.trip .title, .more .col:first-child, .newsletter .col', { 
      origin: 'left' 
    })

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {loading && <Loader />}
      <Header />
      <main className="main">
        <About />
        <Service />
        <Discount />
        <Trips />
        <More />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
