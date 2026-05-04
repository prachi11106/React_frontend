import '../styles/Style.css'

export default function HeroSection() {
  return (
    <section className="hero" id="home">

      {/* Decorative frost blobs */}
      <div className="hero__frost hero__frost--1" />
      <div className="hero__frost hero__frost--2" />
      <div className="hero__frost hero__frost--3" />

      <div className="container hero__container">

        {/* ── Left: Text ── */}
        <div className="hero__content">
          <span className="hero__tag">✦ Handcrafted Since 1998 ✦</span>

          <h1 className="hero__title">
            Baked with <em>Love</em>,<br />
            Kissed by Frost
          </h1>

          <p className="hero__subtitle">
            Artisan breads, pastries, and cakes made fresh every morning
            using traditional recipes and the finest local ingredients.
          </p>

          <div className="hero__actions">
            <a href="#menu"  className="btn-primary">Explore Menu</a>
            <a href="#about" className="btn-outline">Our Story</a>
          </div>

          {/* Stats row */}
          <div className="hero__stats">
            <div className="hero__stat">
              <strong>25+</strong>
              <span>Years Baking</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <strong>80+</strong>
              <span>Recipes</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <strong>100%</strong>
              <span>Natural</span>
            </div>
          </div>
        </div>

        {/* ── Right: Image ── */}
        <div className="hero__image-wrap">
          <div className="hero__image-card">
            <img
              src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80"
              alt="Fresh pastries from Frost Bakery"
            />
          </div>
          {/* Floating badge */}
          <div className="hero__badge">
            <span className="hero__badge-icon">❄</span>
            <div>
              <strong>Fresh Daily</strong>
              <small>From 7am</small>
            </div>
          </div>
        </div>

      </div>

      {/* Scroll hint arrow */}
      <a href="#about" className="hero__scroll-hint">
        <span className="hero__scroll-arrow">↓</span>
      </a>
    </section>
  )
}