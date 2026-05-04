// Features.jsx
// This one file handles three sections:
//   1. About  (our story)
//   2. Menu   (filterable product grid)
//   3. Why Us (4 icon cards)

import { useState } from 'react'
import '../styles/Style.css'

/* ── DATA ─────────────────────────────────────────────── */

const ABOUT_FEATURES = [
    { icon: '🌾', title: 'Local Ingredients', desc: 'We source flour, butter, and eggs from farms within 50 miles of our bakery.' },
    { icon: '👩‍🍳', title: 'Expert Bakers', desc: 'Our team has over 60 combined years of baking experience.' },
    { icon: '❄️', title: 'Frost Recipes', desc: 'Our signature frost-glazed pastries follow a closely guarded family secret.' },
]

const MENU_ITEMS = [
    {
        id: 1, category: 'Breads', name: 'Sourdough Loaf', price: '₹320', badge: 'Bestseller',
        desc: 'Slow-fermented 24 hours with our 25-year-old starter.',
        img: 'https://img.freepik.com/premium-photo/freshly-baked-sourdough-bread-horizontal-background_107173-36565.jpg'
    },
    {
        id: 2, category: 'Breads', name: 'Multigrain Twist', price: '₹290',
        desc: 'Seven grains and seeds baked into a hearty, nutritious loaf.',
        img: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&q=80'
    },
    {
        id: 3, category: 'Breads', name: 'Rosemary Focaccia', price: '₹260',
        desc: 'Crispy crust, pillowy inside with rosemary and sea salt.',
        img: 'https://instantcooks.com/wp-content/uploads/2025/02/Simple-Rosemary-Garlic-Focaccia-Recipe.jpg'
    },
    {
        id: 4, category: 'Pastries', name: 'Frost Croissant', price: '₹150', badge: 'Signature',
        desc: 'Buttery flaky layers with our signature vanilla frost glaze.',
        img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80'
    },
    {
        id: 5, category: 'Pastries', name: 'Almond Danish', price: '₹140',
        desc: 'Rich almond cream inside crispy laminated pastry dough.',
        img: 'https://therecipeshome.com/wp-content/uploads/2025/08/0_2-1754489646552.webp'
    },
    {
        id: 6, category: 'Pastries', name: 'Cinnamon Roll', price: '₹130', badge: 'New',
        desc: 'Soft pillowy rolls with brown sugar swirl and cream glaze.',
        img: 'https://thumbs.dreamstime.com/b/freshly-baked-cinnamon-roll-pastry-horizontal-illustration-photorealistic-crusty-gourmet-bakery-ai-generated-bright-aromatic-287527793.jpg?w=992&q=80'
    },
    {
        id: 7, category: 'Cakes', name: 'Lemon Frost Cake', price: '₹480', badge: 'Signature',
        desc: 'Moist lemon sponge with whipped cream and blue-frost drizzle.',
        img: 'https://howto.cooking/thumb/768/sunshine-lemon-bliss-cake-with-lemon-drizzle.webp'
    },
    {
        id: 8, category: 'Cakes', name: 'Chocolate Ganache', price: '₹520',
        desc: 'Dark Belgian chocolate sponge with silky ganache layers.',
        img: 'https://sugargeekshow.com/wp-content/uploads/2019/01/triple-chocolate-cake.jpg'
    },
    {
        id: 9, category: 'Cakes', name: 'Strawberry Shortcake', price: '₹460',
        desc: 'Light vanilla sponge loaded with fresh cream and strawberries.',
        img: 'https://www.cookingclassy.com/wp-content/uploads/2019/03/strawberry-shortcake-02.jpg'
    },
]

const CATEGORIES = ['All', 'Breads', 'Pastries', 'Cakes']

const WHY_CARDS = [
    { icon: '🌿', title: 'No Preservatives', desc: 'Every item is made fresh with zero artificial additives or preservatives.' },
    { icon: '🥛', title: 'Farm Fresh', desc: 'Dairy sourced daily from local farms for the creamiest results.' },
    { icon: '🔥', title: 'Stone Baked', desc: 'Traditional stone ovens give our breads their perfect crust and flavour.' },
    { icon: '❤️', title: 'Made with Love', desc: 'Small batch baking means personal attention goes into every single item.' },
]

/* ── COMPONENT ────────────────────────────────────────── */

export default function Features() {
    const [activeCategory, setActiveCategory] = useState('All')

    const filteredItems = activeCategory === 'All'
        ? MENU_ITEMS
        : MENU_ITEMS.filter(item => item.category === activeCategory)

    return (
        <>
            {/* ── 1. ABOUT ── */}
            <section className="features-about section" id="about">
                <div className="container features-about__container">

                    {/* Image collage */}
                    <div className="features-about__images">
                        <div className="features-about__img-main">
                            <img
                                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80"
                                alt="Baker kneading dough"
                            />
                        </div>
                        <div className="features-about__img-secondary">
                            <img
                                src="https://images.unsplash.com/photo-1528975604071-b4dc52a2d18c?w=400&q=80"
                                alt="Fresh bread loaves"
                            />
                        </div>
                        <div className="features-about__year">
                            <strong>1998</strong>
                            <span>Est.</span>
                        </div>
                    </div>

                    {/* Text */}
                    <div className="features-about__content">
                        <span className="section-tag">Who We Are</span>
                        <h2>A Family Tradition<br />of Fine Baking</h2>
                        <div className="features-about__divider" />
                        <p className="features-about__lead">
                            Frost Bakery was born in a small kitchen when Margaret Frost decided to
                            share her grandmother's bread recipes with the neighborhood. What started
                            as weekend loaves became a beloved institution.
                        </p>
                        <p className="features-about__body">
                            Today we bake 300+ loaves and 500+ pastries before sunrise every morning.
                            No shortcuts, no preservatives — just honest baking with real ingredients.
                        </p>
                        <div className="features-about__list">
                            {ABOUT_FEATURES.map(f => (
                                <div key={f.title} className="features-about__item">
                                    <span className="features-about__icon">{f.icon}</span>
                                    <div>
                                        <strong>{f.title}</strong>
                                        <p>{f.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* ── 2. MENU ── */}
            <section className="features-menu section" id="menu">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">What We Bake</span>
                        <h2>Our Fresh Menu</h2>
                        <div className="divider" />
                        <p>Everything baked fresh each morning. Once it's gone, it's gone!</p>
                    </div>

                    {/* Category tabs */}
                    <div className="menu__tabs">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat}
                                className={`menu__tab ${activeCategory === cat ? 'menu__tab--active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Product grid */}
                    <div className="menu__grid">
                        {filteredItems.map(item => (
                            <div key={item.id} className="menu__card">
                                <div className="menu__card-img">
                                    <img src={item.img} alt={item.name} />
                                    {item.badge && <span className="menu__badge">{item.badge}</span>}
                                </div>
                                <div className="menu__card-body">
                                    <div className="menu__card-top">
                                        <h3>{item.name}</h3>
                                        <span className="menu__price">{item.price}</span>
                                    </div>
                                    <p className="menu__card-desc">{item.desc}</p>
                                    <button className="menu__order-btn">Add to Order</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 3. WHY US ── */}
            <section className="features-why section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Why Choose Us</span>
                        <h2>The Frost Difference</h2>
                        <div className="divider" />
                    </div>
                    <div className="why__grid">
                        {WHY_CARDS.map(card => (
                            <div key={card.title} className="why__card">
                                <div className="why__card-icon">{card.icon}</div>
                                <h3>{card.title}</h3>
                                <p>{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}