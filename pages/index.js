import Head from 'next/head'
import { useState } from 'react'

const menuItems = [
  {
    name: 'Charred Citrus Salmon',
    desc: 'Satsuma glaze, fennel pollen, herb oil',
    price: '$28'
  },
  {
    name: 'Smoked Mushroom Risotto',
    desc: 'Black garlic, parmesan, lemon zest',
    price: '$22'
  },
  {
    name: 'Fire-Roasted Chicken',
    desc: 'Chili honey, garlic jus, garden greens',
    price: '$24'
  },
  {
    name: 'Stone Fruit Tart',
    desc: 'Vanilla bean creme, toasted oat crust',
    price: '$12'
  }
]

const reviews = [
  {
    quote:
      'A calm, glowing room with food that feels like a story. Every plate was intentional.',
    name: 'Jordan M.'
  },
  {
    quote:
      'The citrus salmon is a must. Beautiful service and a playlist we actually Shazamed.',
    name: 'Avery K.'
  },
  {
    quote:
      'We celebrated an anniversary and the team made it effortless. Save room for dessert.',
    name: 'Priya S.'
  }
]

export default function Home() {
  const [showBooking, setShowBooking] = useState(false)
  const [showTasting, setShowTasting] = useState(false)

  const toggleBooking = () => {
    setShowBooking((prev) => !prev)
    setShowTasting(false)
  }

  const toggleTasting = () => {
    setShowTasting((prev) => !prev)
    setShowBooking(false)
  }

  return (
    <div className="page">
      <Head>
        <title>Sam Restaurant</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <header className="hero">
        <nav className="nav">
          <div className="logo">Sam Restaurant</div>
          <div className="nav-links">
            <a href="#menu">Menu</a>
            <a href="#story">Story</a>
            <a href="#events">Events</a>
            <button className="cta">Reserve</button>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Seasonal kitchen · coastal influence</p>
            <h1>
              Dine by candlelight and citrus smoke in the heart of the city.
            </h1>
            <p className="subhead">
              Sam Restaurant is a modern bistro focused on charred flavors,
              slow-simmered sauces, and a weekly market-driven menu.
            </p>
            <div className="hero-actions">
              <button className="cta solid" onClick={toggleBooking}>
                Book a table
              </button>
              <button className="cta ghost" onClick={toggleTasting}>
                View tasting menu
              </button>
            </div>
            {(showBooking || showTasting) && (
              <div className="hero-panel">
                {showBooking && (
                  <form
                    className="booking-form"
                    action="mailto:samailasamailatech@gmail.com"
                    method="post"
                    encType="text/plain"
                  >
                    <h3>Reserve a table</h3>
                    <label>
                      Date
                      <input type="date" required />
                    </label>
                    <label>
                      Time
                      <input type="time" required />
                    </label>
                    <label>
                      Party size
                      <select defaultValue="2">
                        <option value="1">1 guest</option>
                        <option value="2">2 guests</option>
                        <option value="3">3 guests</option>
                        <option value="4">4 guests</option>
                        <option value="5">5 guests</option>
                        <option value="6">6 guests</option>
                      </select>
                    </label>
                    <label>
                      Name
                      <input type="text" placeholder="Full name" required />
                    </label>
                    <label>
                      Email
                      <input type="email" placeholder="you@email.com" required />
                    </label>
                    <button className="cta solid" type="submit">
                      Reserve
                    </button>
                  </form>
                )}

                {showTasting && (
                  <div className="tasting-panel">
                    <h3>Chef's Tasting Menu</h3>
                    <p>Six courses · $78 per guest · Optional wine pairing</p>
                    <ul>
                      <li>Citrus ember crudo</li>
                      <li>Charred leek & potato veloute</li>
                      <li>Hand-rolled pasta, smoked butter</li>
                      <li>Open-flame market fish</li>
                      <li>Herb-finished lamb</li>
                      <li>Stone fruit semifreddo</li>
                    </ul>
                    <button className="cta ghost">Request tasting</button>
                  </div>
                )}
              </div>
            )}
            <div className="hero-meta">
              <div>
                <span>Open</span>
                <strong>Tue-Sun · 5pm - 11pm</strong>
              </div>
              <div>
                <span>Neighborhood</span>
                <strong>Riverside Arts District</strong>
              </div>
              <div>
                <span>Call</span>
                <strong>(415) 555-0137</strong>
              </div>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card__glow" />
            <div className="hero-card__content">
              <p className="label">Tonight's special</p>
              <h3>Citrus ember gnocchi</h3>
              <p>
                Sweet potato gnocchi, preserved lemon, smoked ricotta, charred
                scallion.
              </p>
              <div className="hero-card__footer">
                <span>Chef Sam</span>
                <span>$21</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="menu" className="section menu">
        <div className="section-head">
          <p className="eyebrow">Menu highlights</p>
          <h2>Signature plates</h2>
          <p>
            Plates rotate with the market. Expect citrus, smoke, and layers of
            herbs in every course.
          </p>
        </div>
        <div className="menu-grid">
          {menuItems.map((item) => (
            <article className="menu-card" key={item.name}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
              <span>{item.price}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="story" className="section story">
        <div className="story-content">
          <div>
            <p className="eyebrow">Our story</p>
            <h2>Built around fire, finished with light.</h2>
          </div>
          <p>
            Inspired by coastal nights and open-flame kitchens, Sam Restaurant
            blends slow cooking with a playlist of soul, jazz, and soft house.
            Our dining room is small, intimate, and designed for long meals.
          </p>
          <ul className="story-list">
            <li>Handmade pastas every afternoon.</li>
            <li>Natural wines & small-batch aperitifs.</li>
            <li>Private chef’s counter for 10 seats.</li>
          </ul>
        </div>
        <div className="story-panel">
          <div className="panel-tag">Chef's counter</div>
          <div>
            <h3>Six courses, one story.</h3>
            <p>
              Reserve the chef's counter for a guided tasting, paired with
              seasonal cocktails and bright mineral wines.
            </p>
            <button className="cta ghost">Request a private seating</button>
          </div>
        </div>
      </section>

      <section id="events" className="section events">
        <div className="events-grid">
          <div>
            <p className="eyebrow">Events</p>
            <h2>Evenings worth dressing up for.</h2>
            <p>
              Every month we host a chef collab, vinyl night, and a sunrise brunch
              pop-up.
            </p>
          </div>
          <div className="events-cards">
            <article>
              <h3>Vinyl & Vermouth</h3>
              <p>Fridays · 9pm - late</p>
            </article>
            <article>
              <h3>Market Tasting</h3>
              <p>First Saturday · 7pm</p>
            </article>
            <article>
              <h3>Sunday Citrus Brunch</h3>
              <p>Monthly · 10am - 2pm</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section reviews">
        <div className="section-head">
          <p className="eyebrow">Guest notes</p>
          <h2>What people are saying</h2>
        </div>
        <div className="review-grid">
          {reviews.map((review, index) => (
            <article className="review-card" key={index}>
              <p>“{review.quote}”</p>
              <span>{review.name}</span>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div>
          <h3>Sam Restaurant</h3>
          <p>101 Horizon Ave · Riverside</p>
        </div>
        <div>
          <p>hello@samrestaurant.com</p>
          <p>(415) 555-0137</p>
        </div>
        <div>
          <p>Follow us</p>
          <div className="socials">
            <span>Instagram</span>
            <span>Spotify</span>
            <span>OpenTable</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
