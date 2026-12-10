import { useEffect, useState } from "react";
import "./App.css";

const hostingTypes = [
  { icon: "▤", title: "Web Hosting", price: "Starting at $3.75/mo" },
  { icon: "W", title: "WordPress Hosting", price: "Starting at $4.00/mo" },
  { icon: "☁", title: "VPS Hosting", price: "Starting at $33.99/mo" },
  { icon: "▥", title: "Dedicated Hosting", price: "Starting at $145.99/mo" },
];

const features = [
  ["01", "Free Domain", "Get a free domain name with selected hosting plans."],
  ["02", "Free Website Transfer", "Move your website easily with our support team."],
  ["03", "One Click Install", "Install your favorite applications in just one click."],
  ["04", "Free SSL Certificate", "Keep your website protected with secure connections."],
  ["05", "Unlimited Bandwidth", "Enjoy reliable resources for your visitors."],
  ["06", "Daily Backups", "Keep your important website data protected."],
];

const plans = [
  {
    name: "Basic",
    price: "3.75",
    description: "Perfect for personal websites.",
    features: ["1 Website", "10 GB SSD Storage", "Free SSL", "24/7 Support"],
  },
  {
    name: "Business",
    price: "8.99",
    description: "Perfect for growing businesses.",
    popular: true,
    features: ["Unlimited Websites", "50 GB SSD Storage", "Free SSL", "Daily Backups"],
  },
  {
    name: "Premium",
    price: "14.99",
    description: "For professional websites.",
    features: ["Unlimited Websites", "100 GB SSD Storage", "Advanced Security", "Priority Support"],
  },
];

const reviews = [
  {
    text: "Hostaro provides excellent hosting services. My website is fast, secure and easy to manage.",
    name: "Stella Larson",
    job: "Customer",
  },
  {
    text: "The support team is always helpful. I am very happy with the performance and reliability.",
    name: "Nick Johnson",
    job: "Web Developer",
  },
  {
    text: "A great hosting experience with excellent service and reliable website performance.",
    name: "Scott Smith",
    job: "Business Owner",
  },
];

const questions = [
  ["What is web hosting?", "Web hosting is a service that makes your website available on the internet."],
  ["Which hosting plan should I choose?", "Choose a plan based on your website size, traffic and storage requirements."],
  ["Can I upgrade my hosting plan?", "Yes. You can upgrade your plan whenever your website needs more resources."],
  ["Is customer support available?", "Our support team is available 24 hours a day, 7 days a week."],
];

const team = [
  ["SL", "Stella Larson", "Customer Support"],
  ["NJ", "Nick Johnson", "Web Developer"],
  ["SS", "Scott Smith", "Server Specialist"],
];

function ServerIllustration() {
  return (
    <div className="server-art" aria-label="Hosting server illustration">
      <div className="server-orbit orbit-one" />
      <div className="server-orbit orbit-two" />
      <div className="server-rack rack-one">
        <span /><span /><span />
      </div>
      <div className="server-rack rack-two">
        <span /><span /><span />
      </div>
      <div className="server-rack rack-three">
        <span /><span /><span />
      </div>
      <div className="server-cloud">☁</div>
      <div className="server-dot dot-one" />
      <div className="server-dot dot-two" />
    </div>
  );
}

function SupportIllustration() {
  return (
    <div className="support-art">
      <div className="support-circle">
        <div className="support-head">●</div>
        <div className="support-body" />
        <div className="support-headset">◖</div>
      </div>
      <span className="support-bubble bubble-one">24/7</span>
      <span className="support-bubble bubble-two">✉</span>
      <span className="support-bubble bubble-three">?</span>
    </div>
  );
}

function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="page-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);

  function navigate(nextPage) {
    setPage(nextPage);
    setMenuOpen(false);
    setPagesOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [page]);

  function Header() {
    return (
      <header className="site-header">
        <div className="container nav-container">
          <button className="brand" onClick={() => navigate("home")}>
            <span className="brand-mark">◆</span>
            Hostaro
          </button>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            ☰
          </button>

          <nav className={`navigation ${menuOpen ? "navigation-open" : ""}`}>
            <button
              className={page === "home" ? "nav-link active" : "nav-link"}
              onClick={() => navigate("home")}
            >
              HOME
            </button>

            <div className="nav-dropdown">
              <button
                className="nav-link"
                onClick={() => setPagesOpen(!pagesOpen)}
                aria-expanded={pagesOpen}
              >
                PAGES <span className="chevron">⌄</span>
              </button>

              <div className={`dropdown-menu ${pagesOpen ? "dropdown-visible" : ""}`}>
                <button onClick={() => navigate("about")}>About Us</button>
                <button onClick={() => navigate("hosting")}>Hosting Plans</button>
                <button onClick={() => navigate("team")}>Our Team</button>
                <button onClick={() => navigate("faq")}>FAQ</button>
              </div>
            </div>

            <button
              className={page === "contact" ? "nav-link active" : "nav-link"}
              onClick={() => navigate("contact")}
            >
              CONTACT
            </button>
          </nav>
        </div>
      </header>
    );
  }

  function Hero() {
    return (
      <section className="hero-section">
        <div className="container hero-layout">
          <div className="hero-copy">
            <span className="hero-offer">✦ Don't miss limited-time savings: Saving 20%</span>
            <h1>Web Hosting<br />for Everyone</h1>
            <p>
              Powerful hosting solutions for your website.
              Enjoy fast performance, reliable resources,
              and professional support.
            </p>
            <button className="button button-orange" onClick={() => navigate("hosting")}>
              Get Started <span>→</span>
            </button>
            <small>Image from Freepik</small>
          </div>
          <ServerIllustration />
        </div>
      </section>
    );
  }

  function HostingSection() {
    return (
      <section className="section hosting-section" id="hosting">
        <div className="container">
          <div className="section-title reveal">
            <span className="eyebrow">OUR SERVICES</span>
            <h2>Pick your perfect web hosting plan</h2>
          </div>

          <div className="hosting-grid">
            {hostingTypes.map((item, index) => (
              <button
                className={`hosting-card reveal delay-${index + 1}`}
                key={item.title}
                onClick={() => navigate("hosting")}
              >
                <span className="hosting-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.price}</p>
                <span className="card-arrow">↓</span>
              </button>
            ))}
          </div>

          <div className="features-grid">
            {features.map(([number, title, description], index) => (
              <article className={`feature-item reveal delay-${(index % 3) + 1}`} key={number}>
                <span className="feature-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  function AboutSection() {
    return (
      <section className="section about-section">
        <div className="container about-layout">
          <article className="about-panel orange-panel reveal">
            <span className="eyebrow light">OUR USER EXPERIENCE</span>
            <h2>Simple, powerful and reliable hosting</h2>
            <p>
              We make managing your website simple with powerful hosting
              technology, easy tools and friendly support.
            </p>
            <button className="button button-white" onClick={() => navigate("about")}>
              Learn More
            </button>
          </article>

          <article className="about-panel blue-panel reveal delay-2">
            <span className="eyebrow light">ABOUT HOSTARO</span>
            <h2>Who We Are</h2>
            <p>
              We are dedicated to helping people and businesses build
              their online presence with reliable hosting solutions.
            </p>
            <button className="button button-white" onClick={() => navigate("about")}>
              Get Started
            </button>
          </article>
        </div>
      </section>
    );
  }

  function SupportSection() {
    return (
      <section className="section support-section">
        <div className="container split-layout">
          <div className="split-art reveal">
            <SupportIllustration />
          </div>
          <div className="split-copy reveal delay-2">
            <span className="eyebrow">WE ARE HERE FOR YOU</span>
            <h2>24/7/365 Support</h2>
            <p>
              Our support team is ready to help you whenever you need us.
              Get assistance with your hosting account, website and server.
            </p>
            <button className="button button-orange" onClick={() => navigate("contact")}>
              Contact Us <span>→</span>
            </button>
            <small>Image from Freepik</small>
          </div>
        </div>
      </section>
    );
  }

  function PlansSection() {
    return (
      <section className="section plans-section">
        <div className="container">
          <div className="section-title reveal">
            <span className="eyebrow">OUR PRICING</span>
            <h2>Choose Your Hosting Plan</h2>
            <p>Find the right hosting solution for your needs.</p>
          </div>
          <div className="plans-grid">
            {plans.map((plan, index) => (
              <article className={`plan-card reveal delay-${index + 1}`} key={plan.name}>
                {plan.popular && <span className="popular-tag">MOST POPULAR</span>}
                <h3>{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
                <div className="plan-price"><sup>$</sup>{plan.price}<small>/ month</small></div>
                <button className="button button-blue" onClick={() => navigate("contact")}>
                  Choose Plan
                </button>
                <ul>
                  {plan.features.map((feature) => <li key={feature}>✓ {feature}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  function Testimonials() {
    const review = reviews[reviewIndex];

    return (
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-title reveal">
            <span className="eyebrow">TESTIMONIALS</span>
            <h2>What People Say?</h2>
          </div>
          <div className="testimonial-layout reveal">
            <button
              className="slider-arrow"
              onClick={() => setReviewIndex((reviewIndex + reviews.length - 1) % reviews.length)}
              aria-label="Previous review"
            >‹</button>
            <article className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p>{review.text}</p>
              <div className="review-avatar">{review.name.slice(0, 1)}</div>
              <h3>{review.name}</h3>
              <span>{review.job}</span>
            </article>
            <button
              className="slider-arrow"
              onClick={() => setReviewIndex((reviewIndex + 1) % reviews.length)}
              aria-label="Next review"
            >›</button>
          </div>
          <div className="slider-dots">
            {reviews.map((item, index) => (
              <button
                key={item.name}
                className={reviewIndex === index ? "slider-dot selected" : "slider-dot"}
                onClick={() => setReviewIndex(index)}
                aria-label={`Show review ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  function DedicatedSection() {
    return (
      <section className="section dedicated-section">
        <div className="container">
          <div className="section-title reveal">
            <span className="eyebrow">POWERFUL SERVERS</span>
            <h2>Free OS Setup for Dedicated Servers</h2>
            <p>Powerful technology for your growing business.</p>
          </div>
          <div className="dedicated-layout">
            <div className="dedicated-art reveal">
              <div className="dedicated-server server-a">HOSTARO</div>
              <div className="dedicated-server server-b">HOSTARO</div>
              <div className="dedicated-server server-c">HOSTARO</div>
            </div>
            <div className="dedicated-copy reveal delay-2">
              <h3>Powerful Dedicated Hosting</h3>
              <p>
                Get reliable server performance and a dedicated hosting
                environment designed for demanding websites and applications.
              </p>
              <button className="button button-orange" onClick={() => navigate("hosting")}>
                Get Started <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  function StatisticsSection() {
    return (
      <section className="statistics-section">
        <div className="container statistics-layout">
          <div className="statistics-art reveal">
            <div className="statistics-icon">▤</div>
          </div>
          <div className="statistics-copy reveal delay-2">
            <span className="eyebrow light">HOSTARO IN NUMBERS</span>
            <h2>Hosting you can rely on</h2>
            <p>
              Build your online presence with reliable hosting solutions.
              Enjoy powerful performance and grow your website with confidence.
            </p>
            <div className="statistics-grid">
              <div><strong>62+</strong><span>Countries Served</span></div>
              <div><strong>1.0M</strong><span>Hosted Websites</span></div>
              <div><strong>99.9%</strong><span>Uptime Guarantee</span></div>
              <div><strong>24/7</strong><span>Customer Support</span></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  function FAQSection() {
    return (
      <section className="section faq-section">
        <div className="container faq-container">
          <div className="section-title reveal">
            <span className="eyebrow">NEED HELP?</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-layout">
            <div className="faq-art reveal">
              <div className="faq-cloud">?</div>
              <div className="faq-server">▤</div>
            </div>
            <div className="faq-list reveal delay-2">
              {questions.map(([question, answer], index) => (
                <article className="faq-item" key={question}>
                  <button
                    className="faq-question"
                    onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                    aria-expanded={activeFaq === index}
                  >
                    {question}
                    <span>{activeFaq === index ? "−" : "+"}</span>
                  </button>
                  {activeFaq === index && <p className="faq-answer">{answer}</p>}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  function ContactSection() {
    return (
      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-details reveal">
            <span className="eyebrow">GET IN TOUCH</span>
            <h2>Contact Sales</h2>
            <p>Our team is ready to answer your questions and help you choose the right hosting plan.</p>
            <div className="contact-detail"><span>⌖</span><div><strong>Address</strong><p>123 Hosting Street, New York, USA</p></div></div>
            <div className="contact-detail"><span>☎</span><div><strong>Phone</strong><p>+1 234 567 8900</p></div></div>
            <div className="contact-detail"><span>✉</span><div><strong>Email</strong><p>support@hostaro.com</p></div></div>
          </div>
          <form
            className="contact-form reveal delay-2"
            onSubmit={(event) => {
              event.preventDefault();
              alert("Thank you! Your message has been received.");
              event.currentTarget.reset();
            }}
          >
            <h3>Need help? Get in touch</h3>
            <p>Send us a message and we will get back to you.</p>
            <input type="text" placeholder="Enter your Name" required />
            <input type="email" placeholder="Enter a valid email address" required />
            <textarea placeholder="Enter your message" rows="5" required />
            <button className="button button-orange" type="submit">Send Message</button>
          </form>
        </div>
      </section>
    );
  }

  function Footer() {
    return (
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <button className="brand footer-logo" onClick={() => navigate("home")}>
              <span className="brand-mark">◆</span>Hostaro
            </button>
            <p>Reliable hosting solutions for your online success.</p>
          </div>
          <div className="footer-column">
            <h3>Company</h3>
            <button onClick={() => navigate("about")}>About Us</button>
            <button onClick={() => navigate("team")}>Our Team</button>
            <button onClick={() => navigate("contact")}>Contact</button>
          </div>
          <div className="footer-column">
            <h3>Services</h3>
            <button onClick={() => navigate("hosting")}>Web Hosting</button>
            <button onClick={() => navigate("hosting")}>VPS Hosting</button>
            <button onClick={() => navigate("hosting")}>Dedicated Hosting</button>
          </div>
          <div className="footer-column">
            <h3>Support</h3>
            <button onClick={() => navigate("faq")}>FAQ</button>
            <button onClick={() => navigate("contact")}>Help Center</button>
          </div>
        </div>
        <div className="footer-bottom">© 2026 Hostaro. All Rights Reserved.</div>
      </footer>
    );
  }

  function HomePage() {
    return (
      <>
        <Hero />
        <HostingSection />
        <AboutSection />
        <SupportSection />
        <PlansSection />
        <Testimonials />
        <DedicatedSection />
        <StatisticsSection />
        <FAQSection />
        <ContactSection />
      </>
    );
  }

  function AboutPage() {
    return (
      <>
        <section className="inner-hero"><PageHeading eyebrow="ABOUT HOSTARO" title="Who We Are" description="Reliable hosting solutions for everyone." /></section>
        <AboutSection />
        <SupportSection />
        <StatisticsSection />
        <Testimonials />
      </>
    );
  }

  function HostingPage() {
    return (
      <>
        <section className="inner-hero"><PageHeading eyebrow="OUR SERVICES" title="Web Hosting for Everyone" description="Choose the right hosting solution for your website." /></section>
        <HostingSection />
        <PlansSection />
        <DedicatedSection />
      </>
    );
  }

  function TeamPage() {
    return (
      <>
        <section className="inner-hero"><PageHeading eyebrow="MEET OUR TEAM" title="Our Team" description="People who make your hosting experience better." /></section>
        <section className="section team-section">
          <div className="container team-grid">
            {team.map(([initials, name, role], index) => (
              <article className={`team-card reveal delay-${index + 1}`} key={name}>
                <div className="team-avatar">{initials}</div>
                <h3>{name}</h3>
                <p>{role}</p>
              </article>
            ))}
          </div>
        </section>
        <ContactSection />
      </>
    );
  }

  function FAQPage() {
    return (
      <>
        <section className="inner-hero"><PageHeading eyebrow="HELP CENTER" title="Frequently Asked Questions" description="Find answers to common questions." /></section>
        <FAQSection />
        <ContactSection />
      </>
    );
  }

  function ContactPage() {
    return (
      <>
        <section className="inner-hero"><PageHeading eyebrow="CONTACT HOSTARO" title="Need Help? Get in Touch" description="Our team is ready to help you." /></section>
        <ContactSection />
      </>
    );
  }

  return (
    <>
      <Header />
      <main key={page} className="page-transition">
        {page === "home" && <HomePage />}
        {page === "about" && <AboutPage />}
        {page === "hosting" && <HostingPage />}
        {page === "team" && <TeamPage />}
        {page === "faq" && <FAQPage />}
        {page === "contact" && <ContactPage />}
      </main>
      <Footer />
      <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">↑</button>
    </>
  );
}

export default App;