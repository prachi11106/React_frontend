import '../styles/Style.css'

const REVIEWS = [
  {
    id: 1, name: 'Priya Sharma', role: 'Regular Customer', stars: 5,
    text: 'The Frost Croissant is the best pastry I\'ve had in the city. I stop by every morning — it\'s become part of my daily routine!',
    avatar: 'PS', color: '#8aaec8',
  },
  {
    id: 2, name: 'Rahul Mehta', role: 'Food Blogger', stars: 5,
    text: 'Their sourdough has a depth of flavour I haven\'t found anywhere else. The crust is perfect and it stays moist for days.',
    avatar: 'RM', color: '#c9a84c',
  },
  {
    id: 3, name: 'Ananya Bose', role: 'Office Manager', stars: 5,
    text: 'We order custom cakes for every office birthday. The team is always accommodating and the cakes look as great as they taste!',
    avatar: 'AB', color: '#8b6355',
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials section" id="reviews">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Happy Customers</span>
          <h2>What People Say</h2>
          <div className="divider" />
        </div>

        <div className="testimonials__grid">
          {REVIEWS.map(r => (
            <div key={r.id} className="testimonial__card">
              <div className="testimonial__stars">{'★'.repeat(r.stars)}</div>
              <p className="testimonial__text">"{r.text}"</p>
              <div className="testimonial__author">
                <div className="testimonial__avatar" style={{ background: r.color }}>
                  {r.avatar}
                </div>
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}