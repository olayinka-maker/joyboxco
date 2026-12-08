import Image from "next/image";
import { whatsappLink } from "@/lib/whatsapp";

const categories = [
  {
    title: "Birthday Gifts",
    image:
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Corporate & Executive",
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Just Because",
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Celebrations",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "For Her",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "For Him",
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Wedding & Love",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Festive & Seasonal",
    image:
      "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=800&q=85",
  },
];

const products = [
  {
    name: "The Little Luxuries Box",
    description: "A few lovely things, wrapped up just for them.",
    price: "₦48,000",
    badge: "A LITTLE FAVOURITE",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "The Slow Sunday Set",
    description: "Soft moments, soothing scents, slower days.",
    price: "₦62,000",
    badge: "SELF-CARE",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "The Celebration Box",
    description: "Made for big news and even bigger smiles.",
    price: "₦75,000",
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "The Everyday Edit",
    description: "A thoughtful pick-me-up, for no reason at all.",
    price: "₦55,000",
    badge: "MADE WITH LOVE",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85",
  },
];

const reasons = [
  ["01", "Thoughtfully picked", "Good things, from people who care about the details."],
  ["02", "Made to feel personal", "A little note, their favourite colour, the perfect finishing touch."],
  ["03", "A joy to unwrap", "Beautifully boxed, ribbon tied, ready to make their day."],
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export default function Home() {
  return (
    <main>
      <div className="announcement">
        A LITTLE JOY, DELIVERED &nbsp;·&nbsp; Free Lagos delivery on orders over ₦100,000
      </div>

      <header className="site-header">
        <a aria-label="joyboxco home" className="wordmark" href="#">
          joybox<span>co</span>
          <small>GIFTS THAT FEEL LIKE YOU</small>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#home">Home</a>
          <a href="#collections">Gift boxes</a>
          <a href="#about">Our story</a>
          <a href="#corporate">Corporate</a>
        </nav>
        <a
          className="header-cta"
          href={whatsappLink("Hi joyboxco! I'd love a little help finding the perfect gift.")}
          rel="noreferrer"
          target="_blank"
        >
          Let&apos;s find a gift <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section aria-labelledby="hero-title" className="hero" id="home">
        <div className="hero-copy">
          <Eyebrow>GOOD THINGS, BEAUTIFULLY BOXED</Eyebrow>
          <h1 id="hero-title">
            A little joy
            <br />
            goes a long way.
          </h1>
          <p>
            Thoughtful gifts for the people who make your world a little brighter.
            Pick a box, make it yours, and let us handle the happy.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#collections">
              Find your kind of joy <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#about">
              Get to know us <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-note">
            <span className="note-stars" aria-label="5 out of 5 stars">★★★★★</span>
            <span>Small business, big on the little things.</span>
          </div>
        </div>
        <div className="hero-visual">
          <Image
            alt="A beautifully arranged gift box filled with thoughtful treats"
            className="hero-image"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 55vw"
            src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1800&q=90"
          />
          <div className="image-caption">
            <span>THE JOY BOX</span>
            <span>A happy little unboxing →</span>
          </div>
          <div className="hero-stamp" aria-hidden="true">
            MADE
            <br />
            WITH
            <br />
            JOY <span>♥</span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>THOUGHTFUL BY NATURE</span>
          <span>MADE FOR YOUR PEOPLE</span>
          <span>ALWAYS A JOY TO GIVE</span>
        </div>
      </section>

      <section aria-labelledby="categories-title" className="section categories-section">
        <div className="section-heading">
          <div>
            <Eyebrow>A GIFT FOR EVERY KIND OF MOMENT</Eyebrow>
            <h2 id="categories-title">Who are we celebrating?</h2>
          </div>
          <p>Big milestones, tiny wins, and all the in-between.</p>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <a
              className="category-card"
              href="#collections"
              key={category.title}
              style={{ "--card-index": index } as React.CSSProperties}
            >
              <div className="category-image-wrap">
                <Image
                  alt=""
                  className="category-image"
                  fill
                  sizes="(max-width: 560px) 46vw, (max-width: 900px) 30vw, 22vw"
                  src={category.image}
                />
              </div>
              <span className="category-name">
                {category.title} <span aria-hidden="true">↗</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section aria-labelledby="collections-title" className="section collections-section" id="collections">
        <div className="section-heading">
          <div>
            <Eyebrow>THE JOYBOXCO EDIT</Eyebrow>
            <h2 id="collections-title">A few very good things.</h2>
          </div>
          <p>Picked with care. Ready to make somebody&apos;s day.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-image-wrap">
                <Image
                  alt={product.name}
                  className="product-image"
                  fill
                  sizes="(max-width: 600px) 46vw, (max-width: 900px) 45vw, 24vw"
                  src={product.image}
                />
                <span className="product-badge">{product.badge}</span>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-order">
                  <strong>{product.price}</strong>
                  <a
                    className="order-link"
                    href={whatsappLink(
                      `Hi joyboxco! I'd love to order the ${product.name} (${product.price}). Please share more details.`,
                    )}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Order this box <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="price-note">Every box can be made a little more you. Just ask us.</p>
      </section>

      <section aria-labelledby="about-title" className="story-section" id="about">
        <div className="story-image-wrap">
          <Image
            alt="Hands carefully tying a ribbon around a gift"
            className="story-image"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            src="https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=1200&q=85"
          />
          <span className="story-image-tag">A LITTLE EXTRA LOVE, ALWAYS</span>
        </div>
        <div className="story-copy">
          <Eyebrow>THE HEART OF JOYBOXCO</Eyebrow>
          <h2 id="about-title">It&apos;s not just what&apos;s in the box.</h2>
          <p>
            It&apos;s the pause before they open it. The note that says, “I thought
            of you.” That grin when they realise you really get them. We&apos;re
            here for all of that.
          </p>
          <div className="reasons-list">
            {reasons.map(([number, title, description]) => (
              <div className="reason" key={number}>
                <span className="reason-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="corporate-title" className="corporate-section" id="corporate">
        <div className="corporate-copy">
          <Eyebrow>A LITTLE JOY, A LOT OF IMPACT</Eyebrow>
          <h2 id="corporate-title">Make work feel more human.</h2>
          <p>
            Client thank-yous, team wins, big launches. We help good businesses
            make their people feel like people.
          </p>
          <a
            className="button button-light"
            href={whatsappLink("Hi joyboxco! I'd love to chat about corporate gifting.")}
            rel="noreferrer"
            target="_blank"
          >
            Let&apos;s talk corporate <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="corporate-image-wrap">
          <Image
            alt="Thoughtfully arranged gift packages ready for a team"
            className="corporate-image"
            fill
            sizes="(max-width: 760px) 100vw, 46vw"
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1300&q=85"
          />
          <div className="corporate-image-caption">GOOD THINGS FOR GOOD PEOPLE.</div>
        </div>
        <span className="corporate-sparkle" aria-hidden="true">✳</span>
      </section>

      <section aria-labelledby="custom-title" className="custom-section">
        <div className="custom-photo">
          <Image
            alt="A personal touch being added to a beautifully wrapped present"
            className="custom-image"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            src="https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&w=1200&q=85"
          />
        </div>
        <div className="custom-copy">
          <Eyebrow>YOUR IDEA, OUR LITTLE MAGIC</Eyebrow>
          <h2 id="custom-title">Let&apos;s make it personal.</h2>
          <p>
            Tell us who it&apos;s for and what they love. We&apos;ll put together
            something that feels like it could only ever be for them.
          </p>
          <a
            className="button button-dark"
            href={whatsappLink("Hi joyboxco! I'd like to create a custom gift box.")}
            rel="noreferrer"
            target="_blank"
          >
            Create a custom gift <span aria-hidden="true">↗</span>
          </a>
          <span className="custom-note">YOUR PEOPLE. YOUR MOMENT. YOUR KIND OF JOY.</span>
        </div>
      </section>

      <section aria-labelledby="testimonial-title" className="testimonial-section">
        <div className="testimonial-heading">
          <Eyebrow>LOVE NOTES FROM OUR PEOPLE</Eyebrow>
          <h2 id="testimonial-title">The happy mail.</h2>
        </div>
        <div className="testimonial-grid">
          <figure className="quote-card">
            <div className="quote-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <blockquote>
              “She actually said it was the most thoughtful gift she&apos;d ever
              received. I think we have a new birthday tradition.”
            </blockquote>
            <figcaption><span>Amara O.</span> &nbsp; Lagos</figcaption>
          </figure>
          <figure className="quote-card">
            <div className="quote-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <blockquote>
              “The packaging was beautiful, the little note made it, and
              everything arrived right on time. Just lovely.”
            </blockquote>
            <figcaption><span>Tomi A.</span> &nbsp; Abuja</figcaption>
          </figure>
          <figure className="quote-card">
            <div className="quote-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <blockquote>
              “We sent boxes to our whole team and every single person felt
              special. Already planning the next one!”
            </blockquote>
            <figcaption><span>Nneka E.</span> &nbsp; Lagos</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="instagram-title" className="instagram-section">
        <div className="instagram-heading">
          <div>
            <Eyebrow>THE JOY, LATELY</Eyebrow>
            <h2 id="instagram-title">Little moments from the studio.</h2>
          </div>
          <a className="text-link" href="https://www.instagram.com/" rel="noreferrer" target="_blank">
            Find us on Instagram <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="instagram-grid">
          {[
            "photo-1513201099705-a9746e1e201f",
            "photo-1608755728617-aefab37d2edd",
            "photo-1607344645866-009c320b63e0",
            "photo-1549465220-1a8b9238cd48",
          ].map((photo, index) => (
            <div className="instagram-tile" key={photo}>
              <Image
                alt={`A little joy from the joyboxco studio, moment ${index + 1}`}
                className="instagram-image"
                fill
                sizes="(max-width: 560px) 46vw, 23vw"
                src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=700&q=80`}
              />
              <span aria-hidden="true">↗</span>
            </div>
          ))}
        </div>
      </section>

      <section className="newsletter-section">
        <Eyebrow>A NOTE FROM US, NOW AND THEN</Eyebrow>
        <h2>A little joy in your inbox.</h2>
        <p>First dibs on new boxes, gifting ideas, and the occasional little surprise.</p>
        <a
          className="button button-dark"
          href={whatsappLink("Hi joyboxco! I'd love to hear about new gift boxes and gifting ideas.")}
          rel="noreferrer"
          target="_blank"
        >
          Keep me in the loop <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a aria-label="joyboxco home" className="wordmark footer-wordmark" href="#">
              joybox<span>co</span>
            </a>
            <p>Thoughtful little things for all your favourite people.</p>
            <a
              className="footer-contact"
              href={whatsappLink("Hi joyboxco!")}
              rel="noreferrer"
              target="_blank"
            >
              Say hello on WhatsApp ↗
            </a>
          </div>
          <div className="footer-links">
            <h3>THE GOOD STUFF</h3>
            <a href="#collections">Gift boxes</a>
            <a href="#corporate">Corporate gifting</a>
            <a href="#about">Our story</a>
            <a href="#custom-title">Make it custom</a>
          </div>
          <div className="footer-links">
            <h3>HERE TO HELP</h3>
            <a href={whatsappLink("Hi joyboxco! Can you tell me about delivery?")} rel="noreferrer" target="_blank">Delivery &amp; timing</a>
            <a href={whatsappLink("Hi joyboxco! I have a question about my order.")} rel="noreferrer" target="_blank">Order questions</a>
            <a href={whatsappLink("Hi joyboxco! I'd like help picking a gift.")} rel="noreferrer" target="_blank">Gift-finding help</a>
          </div>
          <div className="footer-note">
            <span aria-hidden="true">✳</span>
            <p>A little thought goes a long way.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} joyboxco. Made with a little extra love.</span>
          <span>GOOD THINGS, BEAUTIFULLY BOXED.</span>
        </div>
      </footer>
    </main>
  );
}
