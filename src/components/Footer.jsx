import '../styles/Style.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" id="contact">
      <div className="container footer__container">

        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__logo"><span>❄</span> Frost Bakery</div>
          <p>Handcrafting memories, one loaf at a time since 1998.</p>
          <div className="footer__socials">
            <a href="#" className="footer__social" aria-label="Instagram">📷</a>
            <a href="#" className="footer__social" aria-label="Facebook">👥</a>
            <a href="#" className="footer__social" aria-label="Twitter">🐦</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#reviews">Reviews</a></li>
          </ul>
        </div>

        {/* Popular */}
        <div className="footer__col">
          <h4>Popular Items</h4>
          <ul>
            <li><a href="#menu">Frost Croissant</a></li>
            <li><a href="#menu">Sourdough Loaf</a></li>
            <li><a href="#menu">Lemon Frost Cake</a></li>
            <li><a href="#menu">Cinnamon Roll</a></li>
          </ul>
        </div>

        {/* Hours */}
        <div className="footer__col">
          <h4>Opening Hours</h4>
          <ul className="footer__hours">
            <li><span>Mon – Fri</span><span>7am – 7pm</span></li>
            <li><span>Saturday</span><span>8am – 6pm</span></li>
            <li><span>Sunday</span><span>8am – 5pm</span></li>
          </ul>
        </div>

      </div>

      <div className="footer__bottom">
        <p>© {year} Frost Bakery. All rights reserved.</p>
        <p>Made with ❤️ and lots of butter.</p>
      </div>
    </footer>
  )
}