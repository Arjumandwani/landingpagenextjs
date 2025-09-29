// app/page.js
"use client";

import React from "react";
import Head from "next/head";
import Link from "next/link";
import { Inter, Poppins } from "next/font/google";

export default function Home() {
  return (
    <>
      <Head>
        <title>WebShop — Next.js</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
{/* NAVBAR */}
<header className="site-nav" role="navigation" aria-label="Main">
  <div className="nav-inner">
    {/* Left: logo */}
    <Link href="/" aria-label="WebShop — Home" className="nav-brand">
      <img src="/shop.png" alt="WebShop" className="nav-logo" />
    </Link>

    {/* Middle: links */}
    <nav className="nav-links" aria-label="Primary">
      <a href="#features" className="nav-link">Features</a>
      <a href="#how" className="nav-link">How it Works</a>
      <a href="#pricing" className="nav-link">Pricing</a>
      <a href="#faq" className="nav-link">FAQ</a>
    </nav>

    {/* Right: CTA */}
    <a href="#pricing" className="nav-cta" aria-label="Get WebShop Today">
      Get It Now
    </a>
  </div>
</header>

<main className="page">
  {/* HERO */}
  <section id="hero" className="hero-wrap" aria-label="Hero">
        <div className="hero">
          {/* Left side: text + CTA */}
          <div className="hero-left">
            <h1 className="hero-title">
              Launch a <span className="highlight">Fully Functional,</span><br />
              SEO Ready, Mobile<br />
              Optimized Online Store —<br />
              Live in Just <span className="highlight">48 Hours.</span>
            </h1>

            <p className="muted-note">
              Simple Pricing &nbsp; One Payment &nbsp; No Hidden Costs. Ever.
            </p>

            {/* ✅ New CTA Button */}
            <a href="#pricing" className="hero-cta" aria-label="Get WebShop Today">
              Get WebShop Today
            </a>
          </div>

          {/* Right side: image */}
          <div className="hero-right" aria-hidden>
            <div className="hero-art">
              <span className="hero-circle" aria-hidden="true" />
              <Link href="#features" aria-label="See features" className="firstimage-link">
                <img
                  src="/firstimage.png"
                  alt="Webshop preview — click to view features"
                  className="firstimage"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>


        {/* TOOLS */}
        <section id="tools" className="tools-section" aria-label="Tools">
          <h3 className="tools-title">Every Tool You Need, All in One Place</h3>

          <div className="tools-grid">
            <Link href="#tools" className="tool-card" aria-label="Documentation">
              <div className="tool-inner">
                <div className="tool-icon">
                  <img src="/documentation.png" alt="Documentation" />
                </div>
                <div className="tool-text">Documentation</div>
              </div>
            </Link>

            <Link href="#tools" className="tool-card" aria-label="Get Support">
              <div className="tool-inner">
                <div className="tool-icon">
                  <img src="/support.png" alt="Support" />
                </div>
                <div className="tool-text">Get Support</div>
              </div>
            </Link>

            <Link href="#pricing" className="tool-card" aria-label="Pre-Sales Question">
              <div className="tool-inner">
                <div className="tool-icon">
                  <img src="/question.png" alt="Pre-Sales" />
                </div>
                <div className="tool-text">Pre-Sales Question</div>
              </div>
            </Link>

            <Link href="#custom" className="tool-card" aria-label="Help In Customization">
              <div className="tool-inner">
                <div className="tool-icon">
                  <img src="/plus.png" alt="Custom" />
                </div>
                <div className="tool-text">Help In Customization</div>
              </div>
            </Link>
          </div>
        </section>
{/* PROMO */}
<section id="shipping" className="promo-sr" aria-label="Shipping integration">
  <div className="promo-sr-card">
    {/* Top row: title + logo (left), box (right) */}
    <div className="promo-sr-top">
      <div className="promo-sr-left">
        <span className="promo-sr-title">WebShop With</span>
        <img src="/Shiprocket.png" alt="Shiprocket" className="promo-sr-logo hoverlift" />
      </div>

      <img src="/box.png" alt="Shipping box" className="promo-sr-box hoverlift" />
    </div>

    {/* Copy below the images */}
    <p className="promo-sr-copy">
      Integrate with multiple delivery channels and deliver products to customers across the globe —
      ensuring fast, reliable, and cost-effective shipping that scales with your business.
    </p>
  </div>
</section>



        {/* PRODUCT DETAILS */}
        <section id="product-details" className="screen-section" aria-label="Product Details & Comparison">
          <div className="screen-card">
            <h3 className="screen-title">Product Details &amp; Comparison</h3>
            <p className="screen-sub">
              View in-depth product information and easily compare features, prices, and specifications side by side
              before making your choice.
            </p>

            <div className="screen-media">
              <img
                src="/cloth.png"
                alt="Product details page showing specs and comparison controls"
                className="screen-img"
              />
            </div>
          </div>
        </section>

        {/* COMPARE */}
        <section id="compare" className="screen-section" aria-label="Compare Products">
          <div className="screen-card">
            <h3 className="screen-title">Compare Products</h3>
            <p className="screen-sub">
              Explore side-by-side comparisons of the latest products. Analyze features, performance, and prices to
              choose the perfect device.
            </p>

            <div className="screen-media">
              <img src="/second.png" alt="Category grid with products ready to compare" className="screen-img" />
            </div>
          </div>
        </section>

        {/* CHECKOUT */}
        <section id="checkout" className="screen-section" aria-label="Secure Checkout & Payments">
          <div className="screen-card">
            <h3 className="screen-title">Secure Checkout &amp; Payments</h3>
            <p className="screen-sub">
              Enter your details, review your order, and complete payments safely with multiple payment methods. Fast
              and secure checkout experience.
            </p>

            <div className="screen-media">
              <img
                src="/Shopping.png"
                alt="Checkout page with billing details and payment methods"
                className="screen-img"
              />
            </div>
          </div>
        </section>
        {/* SHOPPING CART (new) */}
<section id="cart" className="screen-section" aria-label="Your Shopping Cart">
  <div className="screen-card">
    <h2 className="screen-title">Your Shopping Cart</h2>
    <p className="screen-sub">
      Review your selected items, update quantities, choose delivery and payment options,
      and proceed to checkout with confidence.
    </p>

    <div className="screen-media">
      {/* Put the screenshot in /public as shopping-cart.png (or rename below) */}
      <img
        src="/shopping-cart.png"
        alt="Shopping cart page with items, totals and proceed button"
        className="screen-img cart-img"
      />
    </div>
  </div>
</section>


        {/* ADMIN DASHBOARD */}
        <section id="admin" className="screen-section" aria-label="Webshop Admin Dashboard">
          <div className="screen-card">
            <h3 className="screen-title">Webshop Admin Dashboard</h3>
            <p className="screen-sub">
              Monitor sales, track orders, analyze performance, and manage categories — all from a clean, easy-to-use
              dashboard.
            </p>

            <div className="screen-media">
              <img src="/wheel.png" alt="Admin dashboard overview" className="screen-img" />
            </div>
          </div>
        </section>

        {/* ADD NEW PRODUCT */}
        <section id="add-product" className="admin-block" aria-label="Add New Product">
          <div className="admin-card add-product-card">
            <header className="admin-head">
              <h2 className="admin-title">Add New Product</h2>
            </header>
            <p className="admin-sub">
              Fill in product details, upload images, and set stock availability to instantly add new items to your
              webshop.
            </p>

            <div className="admin-img-wrap">
              <img src="/product.png" alt="Add product screen" className="admin-img" />
            </div>
          </div>
        </section>

        {/* MANAGE PRODUCTS */}
        <section id="manage-products" className="admin-block" aria-label="Manage Products">
          <div className="admin-card manage-products-card">
            <header className="admin-head">
              <img src="/manage.png" alt="" className="admin-ico" aria-hidden />
              <h2 className="admin-title">Manage Products</h2>
            </header>
            <p className="admin-sub">
              View, edit, and organize your product catalog. Update pricing, stock, categories, and product status with
              ease.
            </p>

            <div className="admin-img-wrap">
              <img src="/manage.png" alt="Manage products list" className="admin-img" />
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="how-wrap" aria-label="How it works">
          <div className="how-card">
            <div className="how-badge">HOW IT WORKS</div>
            <h2 className="how-title">How Web Shop Works</h2>
            <p className="how-sub">From Payment To A Fully Running Store — We Deliver Everything Ready For You</p>

            <div className="how-steps" role="region" aria-label="Steps">
              {[
                { img: "/lock.png", t: "Pay & Get Your Store", d: "Choose a Web shop plan, make the payment, and instantly receive your ready-made online store.", href: "#pricing" },
                { img: "/person.png", t: "Personalize Your Shop", d: "Add your brand name, logo, banners, and products with just a few clicks.", href: "#features" },
                { img: "/square.png", t: "Connect Payments & Shipping", d: "Activate secure payment gateways and integrate delivery partners like Shiprocket to ship worldwide.", href: "#shipping" },
                { img: "/percentage.png", t: "Start Selling Immediately", d: "Go live in minutes with your professional store and manage everything from the simple admin dashboard.", href: "#checkout" },
              ].map((s, i) => (
                <Link key={i} href={s.href} className="how-step" aria-label={s.t}>
                  <div className="how-step-icon">
                    <img src={s.img} alt={s.t} />
                  </div>
                  <h4 className="how-step-title">{s.t}</h4>
                  <p className="how-step-desc">{s.d}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* MOBILE APP */}
        <section id="mobile" className="mobile-app" aria-label="Mobile App">
          <div className="mobile-inner">
            <div className="mobile-left">
              <Link href="#mobile" aria-label="Mobile app preview">
                <img src="/android.png" alt="Webshop mobile app" className="mobile-phone" />
              </Link>
            </div>

            <div className="mobile-right">
              <h2 className="mobile-title">
                Manage your online business on the go — track sales, update products, and serve customers, all from your
                phone.
              </h2>

              <div className="mobile-features">
                <div className="m-feature">
                  <h4 className="m-feature-title">Real-Time Insights</h4>
                  <p className="m-feature-desc">Monitor revenue, orders, and visitors instantly.</p>
                </div>
                <div className="m-feature">
                  <h4 className="m-feature-title">Product Management</h4>
                  <p className="m-feature-desc">Add, edit, and organize your store in seconds.</p>
                </div>
                <div className="m-feature">
                  <h4 className="m-feature-title">Order & Delivery Tracking</h4>
                  <p className="m-feature-desc">Keep every order flowing smoothly.</p>
                </div>
                <div className="m-feature">
                  <h4 className="m-feature-title">Smart Notifications</h4>
                  <p className="m-feature-desc">Never miss an order or customer update.</p>
                </div>
              </div>

              <div className="mobile-stores">
                <a href="https://play.google.com/" target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play" className="store-link">
                  <img src="/google.png" alt="Google Play" className="store-btn" />
                </a>
                <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store" className="store-link">
                  <img src="/apple.png" alt="App Store" className="store-btn" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="pricing" aria-label="Pricing">
          <h2 className="pricing-title">
            <span className="pricing-strong">Simple Pricing.</span>{" "}
            <span className="pricing-subtle">Full Ownership.</span>
          </h2>

          <div className="pricing-grid">
            {/* Launch Pack */}
            <article className="plan-card">
              <header className="plan-head">
                <h3 className="plan-name">Launch Pack</h3>
              </header>

              <div className="plan-body">
                <ul className="plan-list" role="list">
                  <li>
                    <i aria-hidden>✔</i> Perfect for small businesses starting their online journey
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Ready-made online store
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Add unlimited products
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Basic customization (logo, colors, banners)
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Secure payment gateway integration
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Mobile-friendly design
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Basic support
                  </li>
                </ul>

                <a href="#buy" className="plan-cta" aria-label="Get access fifteen thousand">
                  GET ACCESS ₹15,000
                </a>
              </div>
            </article>

            {/* Premium Launch Pack */}
            <article className="plan-card">
              <header className="plan-head head-alt">
                <h3 className="plan-name">Premium Launch Pack</h3>
              </header>

              <div className="plan-body">
                <ul className="plan-list" role="list">
                  <li>
                    <i aria-hidden>✔</i> Best for growing brands that want to scale faster
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Everything in Starter Plan
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Advanced store customization (layouts, themes)
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Multi-category product support
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Advanced analytics & reporting
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Priority customer support
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Marketing tools (discounts, coupons)
                  </li>
                  <li>
                    <i aria-hidden>✔</i> Custom domain integration
                  </li>
                </ul>

                <a href="#buy" className="plan-cta" aria-label="Get access twenty thousand">
                  GET ACCESS ₹20,000
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="faq" aria-label="Frequently Asked Questions">
          <h2 className="faq-title">Frequently Asked Questions</h2>

          <ul className="faq-list" role="list">
            {[
              {
                q: "How do I measure my windows for custom Blinds?",
                a: "We provide a step-by-step guide with illustrations. You can also Book a free measurement Service.",
              },
              {
                q: "Can I see fabric samples before ordering?",
                a: "Yes! You can request free swatches to feel the material and check colors in Your Home lighting.",
              },
              {
                q: "How Long will My custom blinds take to Deliver?",
                a: "Production usually takes 7–10 business days, plus Standard Delivery Time.",
              },
              {
                q: "Do You offer installation Services?",
                a: "Yes, we provide professional installation or DIY guides if you'd like to install them Yourself.",
              },
              {
                q: "What if my Blinds Don’t fit correctly?",
                a: "We offer a Fit Guarantee. If your Blinds don’t fit as measured, we’ll remake Them for Free.",
              },
            ].map((item, i) => (
              <li key={i} className="faq-item" tabIndex={0} aria-label={`${item.q} — ${item.a}`}>
                <div className="faq-q">{item.q}</div>
                <div className="faq-a">{item.a}</div>
              </li>
            ))}
          </ul>
        </section>

        {/* FOOTER */}
        <footer id="footer" className="footer-wrap" aria-label="Footer">
          <div className="footer">
            {/* Left: brand */}
            <div className="f-col brand">
              <a href="/" className="brand-link" aria-label="WebShop — Home">
                <img src="/shop.png" alt="WebShop" className="brand-img" />
              </a>
              <p className="brand-tag">
                From store design to payments,
                <br />
                everything built for you.
              </p>
            </div>

            {/* Middle: Quick links */}
            <nav className="f-col links" aria-label="Quick links">
              <h4 className="f-title">Quick links</h4>
              <ul className="f-list" role="list">
                <li>
                  <a href="#features" className="f-link">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#how" className="f-link">
                    How it Works
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="f-link">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#faq" className="f-link">
                    FAQ
                  </a>
                </li>
              </ul>
            </nav>

            {/* Right: Contact */}
            <div className="f-col contact">
              <h4 className="f-title">Get In Touch</h4>
              <ul className="f-list" role="list">
                <li>
                  <a href="tel:+919876543210" className="f-link icon-link" aria-label="Call +91-9876543210">
                    <span className="ico" aria-hidden>☎</span>
                    <span>Phone: +91-9876543210</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@webshop.com" className="f-link icon-link" aria-label="Email hello@webshop.com">
                    <span className="ico" aria-hidden>✉</span>
                    <span>Email: hello@webshop.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="f-link icon-link"
                    aria-label="WhatsApp — Chat with us"
                  >
                    <span className="ico" aria-hidden>💬</span>
                    <span>WhatsApp: Chat with us</span>
                  </a>
                </li>
              </ul>

              {/* Socials */}
              <div className="socials" role="group" aria-label="Social media">
                <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="soc" aria-label="Facebook" title="Facebook">
                  <svg viewBox="0 0 24 24" className="soc-ico" aria-hidden>
                    <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5v-2c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" />
                  </svg>
                </a>
                <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="soc" aria-label="Instagram" title="Instagram">
                  <svg viewBox="0 0 24 24" className="soc-ico" aria-hidden>
                    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zm5.75-2.75a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25z" />
                  </svg>
                </a>
                <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="soc" aria-label="LinkedIn" title="LinkedIn">
                  <svg viewBox="0 0 24 24" className="soc-ico" aria-hidden>
                    <path d="M4.98 3.5A2.5 2.5 0 1 1 2.5 6 2.5 2.5 0 0 1 4.98 3.5zM3 8.5h4v12H3zM9 8.5h3.8v1.9h.1c.5-1 1.8-2.1 3.7-2.1 4 0 4.8 2.6 4.8 6v6h-4v-5.3c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V20.5H9z" />
                  </svg>
                </a>
                <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="soc" aria-label="Twitter" title="Twitter">
                  <svg viewBox="0 0 24 24" className="soc-ico" aria-hidden>
                    <path d="M3 3h4.7l4.6 6.5L17.7 3H21l-7 9.3L21 21h-4.7l-4.8-6.8L6.3 21H3l7.3-9.7z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <style jsx>{`
        :root {
          --bg: #0f4f36;
          --accent: #e08a00;
          --muted: #64748b;
          --ink: #0f1720;
          --border: #e6eef0;
          --blue-outline: #2aa3ff;

          /* font weights */
          --w-xbold: 800;
          --w-bold: 700;
          --w-med: 500;
          --w-reg: 400;
        }
          .site-nav { width:100%; background:#fff; border-bottom:1px solid #e5e7eb; position:sticky; top:0; z-index:50; }
.nav-inner { max-width:1150px; margin:0 auto; display:flex; align-items:center; justify-content:space-between; gap:16px; padding:12px 20px; }
.nav-logo { height:40px; width:auto; }
.nav-links { display:flex; gap:22px; }
.nav-link { font-family:Poppins, sans-serif; font-size:15px; font-weight:500; color:#111827; text-decoration:none; }
.nav-link:hover { color:#f97316; }

/* CTA in navbar */
.nav-cta {
  background:#f97316; color:#fff; font-weight:700; font-size:14px;
  padding:10px 16px; border-radius:8px; text-decoration:none;
  transition:transform .18s ease, background .18s ease, box-shadow .18s ease;
}
.nav-cta:hover { background:#ea580c; transform:translateY(-2px); box-shadow:0 10px 20px rgba(0,0,0,.12); }

/* (Optional) fully remove old hero topbar if its CSS exists */
.hero-topbar { display:none !important; }

          /* Yellow button in hero topbar */
.get-btn {
  background: #fbbf24;      /* bright yellow */
  color: #000;              /* black text for contrast */
  font-weight: 700;
  font-size: 14px;
  padding: 10px 20px;
  border-radius: 8px;
  text-decoration: none;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.15);
  transition: transform 180ms ease, background-color 180ms ease, box-shadow 180ms ease;
}

.get-btn:hover {
  background: #fcd34d;      /* lighter yellow on hover */
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.18);
}
/* ===== HERO CTA button ===== */
.hero-cta {
  display: inline-block;
  margin-top: 14px;
  background: #fbbf24;
  color: #111827;
  font-weight: 700;
  font-size: 13px;
  padding: 6px 10px;
  border-radius: 6px;
  text-decoration: none;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
  transition: transform 0.18s ease, background-color 0.18s ease, box-shadow 0.18s ease;

  width: auto !important;
  max-width: fit-content;
  white-space: nowrap;
  align-self: flex-start;
}
  /* Navbar */
.site-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  background: #0f4f36;   /* dark green background (from your screenshot) */
  border-radius: 0;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.nav-logo {
  height: 42px;
  width: auto;
  display: block;
}

.nav-links {
  display: flex;
  gap: clamp(16px, 2vw, 28px);
}

/* 🔥 Navbar links styled like screenshot */
.nav-link {
  color: #ffffff;             /* white text by default */
  font-size: 15px;            /* same size as screenshot */
  font-weight: 600;
  text-decoration: none;
  transition: color 180ms ease, transform 180ms ease;
}

.nav-link:hover {
  color: #f59e0b;             /* orange on hover */
  transform: translateY(-1px);
}

.nav-link:focus-visible {
  outline: 2px solid #f59e0b; /* orange focus outline */
  outline-offset: 3px;
  border-radius: 4px;
}
/* Hero title */
.hero-title {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 700;
  font-size: clamp(28px, 4vw, 42px); /* responsive, matches screenshot */
  line-height: 1.2;
  margin: 0;
  color: #ffffff; /* default text is white */
}

/* Orange highlights */
.highlight {
  color: #f59e0b;   /* orange */
  font-weight: 700; /* bold like in screenshot */
}


/* 🔥 Hover effect */
.hero-cta:hover {
  background: #fcd34d;             /* lighter yellow */
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.18);
}

/* 🔥 Active (when clicked) */
.hero-cta:active {
  background: #f59e0b;             /* darker orange */
  transform: translateY(0) scale(0.98);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

/* 🔥 Keyboard focus */
.hero-cta:focus-visible {
  outline: 2px solid rgba(42,163,255,0.55);
  outline-offset: 3px;
}


.get-btn:active {
  background: #f59e0b;      /* slightly darker when clicked */
  transform: translateY(-1px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.get-btn:focus-visible {
  outline: 3px solid rgba(42, 163, 255, 0.6);
  outline-offset: 4px;
}


        .page {
          min-height: 100vh;
          padding: clamp(18px, 3.2vw, 48px);
          background: #fff;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: clamp(24px, 3.2vw, 48px);
          font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
          box-sizing: border-box;
        }

        /* HERO */
        .hero-wrap {
          width: 100%;
          background: #0f4f36;
          max-width: 1400px;
          margin: 0 auto;
          box-sizing: border-box;
        }
        .hero {
          background: var(--bg);
          color: #fff;
          border-radius: 12px;
          padding: clamp(20px, 4.8vw, 72px);
          display: grid;
          grid-template-columns: 1fr 560px;
          gap: clamp(18px, 3vw, 36px);
          align-items: center;
          position: relative;
          overflow: hidden;
        }
        .hero-topbar {
          position: absolute;
          inset: 16px 16px auto 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          pointer-events: none;
          gap: 12px;
        }
        .shop-img {
          height: 40px;
          width: auto;
          pointer-events: auto;
        }
        .get-btn {
          pointer-events: auto;
          display: inline-flex;
        }
        .buttonyellow-img {
          height: 38px;
          width: auto;
          display: block;
        }
        @media (max-width: 1040px) {
          .hero {
            grid-template-columns: 1fr;
            padding: clamp(18px, 4.2vw, 48px);
          }
          .hero-topbar {
            inset: 12px;
          }
          .shop-img {
            height: 34px;
          }
          .buttonyellow-img {
            height: 34px;
          }
        }
        .hero-left {
          display: flex;
          flex-direction: column;
          gap: 14px;
          color: #ffffff;
          width: 100%;
        }
        .hero-title {
          font-family: Poppins, system-ui, sans-serif;
          font-weight: 700;
          font-size: 42px;
          line-height: 100%;
          margin: 0;
        }
        .highlight {
          color: var(--accent);
        }
        .muted-note {
          color: rgba(255, 255, 255, 0.85);
          font-size: 13px;
        }
        .hero-right {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 240px;
          position: relative;
        }
        .hero-art {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .firstimage-link {
          display: inline-block;
          border-radius: 12px;
        }
        .firstimage {
          width: 100%;
          object-fit: contain;
          border-radius: 10px;
          position: relative;
          z-index: 1;
          transition: transform 220ms ease, box-shadow 220ms ease;
        }
        .firstimage-link:hover .firstimage,
        .firstimage-link:focus-visible .firstimage {
          transform: translateY(-6px) scale(1.03);
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.18);
        }
        .firstimage-link:focus-visible {
          outline: 3px solid rgba(42, 163, 255, 0.6);
          outline-offset: 4px;
        }
        .hero-circle {
          position: absolute;
          z-index: 0;
          width: clamp(180px, 28vw, 360px);
          height: clamp(180px, 28vw, 360px);
          border-radius: 50%;
          background: #e08a00;
          left: 56%;
          top: 56%;
          transform: translate(-50%, -50%);
          opacity: 0.98;
        }
        @media (max-width: 1040px) {
          .hero-circle {
            width: clamp(160px, 46vw, 300px);
            height: clamp(160px, 46vw, 300px);
            left: 50%;
            top: 52%;
          }
        }
          html, body {
  margin: 0;
  padding: 0;
}
/* Remove default spacing */
.site-nav {
  margin-bottom: 0 !important;
}

.page {
  padding-top: 0 !important;
}

/* Hero should start immediately below navbar */
.hero-wrap {
  margin-top: 0 !important;
  padding-top: 0 !important;
}

        .hero .firstimage-link:hover .firstimage,
        .hero .firstimage:hover {
          transform: translateY(-6px) scale(1.04) rotate(-0.5deg);
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.18);
          filter: saturate(1.05);
        }
        .hero .firstimage-link:focus-visible {
          outline: 3px solid rgba(42, 163, 255, 0.6);
          outline-offset: 4px;
          border-radius: 12px;
        }
        .hero .firstimage-link:active .firstimage {
          transform: translateY(-2px) scale(1.01);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.16);
        }
        .hero-topbar .shop-img {
          height: 40px;
          width: auto;
          transition: transform 200ms ease, filter 200ms ease, box-shadow 200ms ease;
          cursor: pointer;
        }
        .hero-topbar .shop-img:hover {
          transform: translateY(-4px) scale(1.05);
          filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.25));
        }
        .hero-topbar .shop-img:active {
          transform: translateY(-1px) scale(1.02);
          filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.2));
        }
        .hero-topbar .get-btn:focus-visible .shop-img {
          outline: 3px solid rgba(42, 163, 255, 0.6);
          outline-offset: 4px;
          border-radius: 8px;
        }

        /* CTA base (unused here but kept) */
        .cta-btn {
          --btn-bg: #f59e0b;
          --btn-bg-hover: #fbbf24;
          --btn-bg-active: #f59e0b;
          --btn-text: #ffffff;

          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 38px;
          padding: 0 18px;
          border-radius: 999px;
          background: var(--btn-bg);
          color: var(--btn-text);
          font-weight: 700;
          font-size: 14px;
          text-decoration: none;
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.18);
          transition: transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease, filter 0.18s ease;
        }
          /* HOW IT WORKS card */
.how-card {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  background: #fff;
  border: 2px solid #3ba3ff;     /* blue outline like screenshot */
  border-radius: 12px;
  text-align: center;
}

/* Badge */
.how-badge {
  display: inline-block;
  font-family: Poppins, system-ui, sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #111827;
  background: #f3f4f6;
  border-radius: 20px;
  padding: 4px 10px;
  margin-bottom: 12px;
}

/* Title */
.how-title {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 700;                  /* bold */
  font-size: clamp(20px, 2.8vw, 24px);
  color: #111827;
  margin: 0 0 8px;
  line-height: 1.3;
}

/* Subtitle */
.how-sub {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 400;                  /* regular */
  font-size: clamp(15px, 2.2vw, 50px);
  color: #4b5563;                    /* gray */
  line-height: 1.6;
  margin: 0 auto 32px;
  max-width: 720px;                  /* keep subtitle readable width */
}
/* Badge */
.how-badge {
  display: inline-block;
  font-family: Poppins, system-ui, sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #111827;
  background: #f3f4f6;
  border-radius: 20px;
  padding: 6px 14px;
  margin-bottom: 12px;
  transition: all 0.25s ease;   /* smooth animation */
  cursor: pointer;              /* pointer cursor */
}

/* Hover effect */
.how-badge:hover {
  background: #3ba3ff;          /* blue background */
  color: #fff;                  /* white text */
  transform: translateY(-2px);  /* subtle lift */
  box-shadow: 0 6px 12px rgba(0,0,0,0.12);
}

/* Steps wrapper */
.how-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
  margin-top: 20px;
}

/* Individual step */
.how-step {
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

/* Step icon */
.how-step-icon {
  background: #fff;
  border-radius: 50%;
  padding: 16px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}
.how-step-icon img {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

/* Step title */
.how-step-title {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 600;
  font-size: 16px;
  color: #111827;
  text-align: center;
  margin: 0;
}

/* Step description */
.how-step-desc {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 400;
  font-size: 14px;
  color: #4b5563;
  line-height: 1.5;
  text-align: center;
  margin: 0;
  max-width: 220px;
}

/* Responsive */
@media (max-width: 900px) {
  .how-steps {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
}
@media (max-width: 600px) {
  .how-steps {
    grid-template-columns: 1fr;
  }
}


        .cta-left-btn {
          --btn-bg: #f59e0b;
          --btn-bg-hover: #fbbf24;
          --btn-bg-active: #d97706;
          --btn-text: #ffffff;

          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 22px;
          border-radius: 8px;
          background: var(--btn-bg);
          color: var(--btn-text);
          font-weight: 700;
          font-size: 15px;
          text-decoration: none;
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.18);
          transition: transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease;
        }
        .cta-left-btn:hover {
          background: var(--btn-bg-hover);
          transform: translateY(-3px);
          box-shadow: 0 14px 28px rgba(0, 0, 0, 0.22);
        }
        .cta-left-btn:active {
          background: var(--btn-bg-active);
          transform: translateY(-1px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
        .cta-left-btn:focus-visible {
          outline: 3px solid var(--blue-outline);
          outline-offset: 3px;
        }

        /* Features/Tools */
        .features-section {
          width: 100%;
          max-width: 1200px;
          text-align: center;
          margin: 0 auto;
        }
        .features-heading {
          font-family: Poppins, sans-serif;
          font-weight: 600;
          font-size: clamp(20px, 3.2vw, 36px);
          line-height: 1.1;
          margin-bottom: 16px;
          color: #0f1720;
        }
        .features-row {
          display: flex;
          gap: 18px;
          justify-content: center;
          align-items: stretch;
          flex-wrap: nowrap;
          overflow-x: auto;
          scroll-snap-type: x proximity;
          padding-bottom: 6px;
        }
        .feature-card {
          flex: 0 0 300px;
          max-width: 300px;
          scroll-snap-align: start;
          text-decoration: none;
          color: inherit;
          display: flex;
          justify-content: center;
        }
        .feature-card-inner {
          background: #0f4f36;
          border-radius: 12px;
          padding: 18px;
          width: 100%;
          color: #fff;
          display: flex;
          flex-direction: column;
          gap: 10px;
          align-items: flex-start;
          box-shadow: 0 12px 28px rgba(6, 20, 15, 0.12);
          border: 4px solid #0f4f36;
          transition: 0.2s;
        }
        .feature-card-inner:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(6, 20, 15, 0.18);
        }
        .feature-media {
          width: 100%;
          background: #fff;
          border-radius: 8px;
          padding: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 6px;
        }
        .feature-media img {
          max-width: 120px;
          display: block;
        }
        .feature-title {
          font-weight: 600;
          font-size: clamp(16px, 1.6vw, 20px);
          margin: 0;
          color: #fff;
        }
        .feature-desc {
          font-size: 14px;
          margin: 0;
          color: rgba(255, 255, 255, 0.95);
        }

        .tools-title {
          font-weight: 600;
          font-size: clamp(20px, 3vw, 36px);
          text-align: center;
          margin: 0 0 12px;
          color: #111;
        }
        .tools-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }
        .tool-card {
          border-radius: 8px;
          text-decoration: none;
          color: inherit;
        }
        .tool-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 18px;
          border: 1px solid #e6e7e8;
          border-radius: 8px;
          background: #fff;
          min-height: 110px;
          transition: transform 180ms ease, box-shadow 180ms ease;
        }
        .tool-inner:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 28px rgba(6, 20, 15, 0.08);
        }
        .tool-icon img {
          width: 44px;
          height: 44px;
          object-fit: contain;
        }
        .tool-text {
          font-weight: 600;
          color: #0f4f36;
          font-size: 14px;
        }
        @media (max-width: 980px) {
          .tools-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 540px) {
          .tools-grid {
            grid-template-columns: 1fr;
          }
          .feature-card-inner {
            padding: 14px;
          }
        }

        /* Promo */
        .promo-card {
          display: flex;
          gap: 18px;
          align-items: center;
          padding: 22px 18px;
          border-radius: 12px;
          border: 1px solid #e6eef0;
          background: linear-gradient(180deg, #fbfdfd 0%, #fff 100%);
          position: relative;
          overflow: visible;
          height: 400px;
          width: 1150px;
        }
        .promo-left { flex: 1; }
        .promo-top {
          display: flex;
          gap: 14px;
          align-items: center;
          margin-bottom: 8px;
          flex-wrap: wrap;
        }
        .promo-title {
          font-weight: 600;
          font-size: 20px;
          color: #0f1720;
          margin: 0;
        }
        .img-button {
          background: transparent;
          border: none;
          padding: 0;
          line-height: 0;
          cursor: pointer;
        }
        .img-button:focus-visible {
          outline: 3px solid rgba(42, 163, 255, 0.6);
          outline-offset: 4px;
          border-radius: 10px;
        }
        .shiprocket-logo-img {
          width: clamp(120px, 20vw, 200px);
          transition: transform 220ms ease, filter 220ms ease;
        }
        .shiprocket-button:hover .shiprocket-logo-img {
          transform: translateY(-6px) scale(1.04);
          filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.12));
        }
        .promo-desc {
          font-size: 16px;
          line-height: 1.6;
          color: #475569;
          margin: 0;
        }
        .promo-right {
          width: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
          /* Hoverable Shopping Cart image */
.cart-img {
  transform: translateZ(0);
  transition: transform 240ms ease, box-shadow 240ms ease, filter 240ms ease;
  will-change: transform;
}

.cart-img:hover {
  transform: translateY(-8px) scale(1.04) rotate(-0.6deg);
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.22);
  filter: saturate(1.06) contrast(1.02);
}
  /* FEATURES (responsive) */
.features-section {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
  padding-inline: 8px;
}

.features-heading {
  font-family: Poppins, sans-serif;
  font-weight: 600;
  font-size: clamp(20px, 3.2vw, 36px);
  line-height: 1.1;
  margin-bottom: 16px;
  color: #0f1720;
}

/* Desktop/tablet: grid */
.features-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(240px, 1fr));
  gap: 18px;
  align-items: stretch;
}

/* Cards */
.feature-card {
  text-decoration: none;
  color: inherit;
  display: flex;
  justify-content: center;
}
.feature-card-inner {
  background: #0f4f36;
  border-radius: 12px;
  padding: 18px;
  width: 100%;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
  box-shadow: 0 12px 28px rgba(6, 20, 15, 0.12);
  border: 4px solid #0f4f36;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.feature-card-inner:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(6, 20, 15, 0.18);
}
.feature-media {
  width: 100%;
  background: #fff;
  border-radius: 8px;
  padding: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 6px;
}
.feature-media img { max-width: 120px; display: block; }
.feature-title { font-weight: 600; font-size: clamp(16px, 1.6vw, 20px); margin: 0; color: #fff; }
.feature-desc { font-size: 14px; margin: 0; color: rgba(255,255,255,0.95); }

/* Medium: 2 columns */
@media (max-width: 980px) {
  .features-row {
    grid-template-columns: repeat(2, minmax(220px, 1fr));
  }
}

/* Small/mobile: swipeable carousel */
@media (max-width: 560px) {
  .features-row {
    display: flex;
    gap: 14px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    padding: 2px 2px 10px;
  }
  .feature-card {
    flex: 0 0 85%;
    max-width: 85%;
    scroll-snap-align: center;
  }
  .feature-card-inner { padding: 16px; }
  .feature-media { padding: 12px; }
  .feature-media img { max-width: 96px; }
}

/* Default (desktop/tablet): flex row */
.features-row {
  display: flex;
  gap: 18px;
  justify-content: center;
  align-items: stretch;
  flex-wrap: nowrap;
}

/* Mobile: stack vertically */
@media (max-width: 560px) {
  .features-row {
    flex-direction: column;   /* stack */
    align-items: center;      /* center each card */
  }

  .feature-card {
    flex: 1 1 100%;
    max-width: 100%;
  }

  .feature-card-inner {
    width: 100%;
  }
}


/* Accessibility: respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  .cart-img,
  .cart-img:hover {
    transition: none;
    transform: none;
    box-shadow: none;
    filter: none;
  }
}

        .promo-illustration {
          width: 160px;
          height: 120px;
          border-radius: 8px;
          background: linear-gradient(135deg, #fff 0%, #f3f4f6 100%);
          box-shadow: 0 8px 20px rgba(12, 30, 24, 0.06);
        }
        .box-link { position: absolute; right: 18px; top: -20px; }
        .box-img {
          width: clamp(72px, 12vw, 130px);
          transition: transform 220ms ease, filter 220ms ease;
        }
        .box-link:hover .box-img {
          transform: translateY(-8px) rotate(-2deg) scale(1.05);
          filter: drop-shadow(0 10px 16px rgba(0, 0, 0, 0.14));
        }
        @media (max-width: 820px) {
          .promo-card {
            flex-direction: column;
            gap: 12px;
            padding: 16px;
            height: auto;
          }
          .promo-right { width: 100%; }
          .box-link { position: static; margin-top: 8px; text-align: center; }
          .box-img { margin: 0 auto; }
        }

        /* HOW */
        .how-wrap { width: 100%; display: flex; justify-content: center; }
        .how-card {
          width: 100%;
          max-width: 1180px;
          border-radius: 12px;
          padding: clamp(18px, 2.6vw, 28px);
          background: linear-gradient(180deg, #fff 0%, #fbfdff 100%);
          border: 6px solid rgba(42, 163, 255, 0.12);
          box-shadow: 0 20px 40px rgba(40, 120, 200, 0.06);
          text-align: center;
        }
        .how-steps {
          display: flex;
          gap: clamp(12px, 2vw, 18px);
          justify-content: center;
          overflow-x: auto;
          scroll-snap-type: x proximity;
          padding: 6px 4px;
        }
          /* Pricing section */
.pricing {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.pricing-title {
  text-align: center;
  font-size: clamp(22px, 3vw, 32px);
  margin: 6px 0 18px;
  line-height: 1.2;
}

.pricing-grid {
  display: flex;
  justify-content: center;
  gap: 22px;
  flex-wrap: wrap;
}

/* Pricing card */
.plan-card {
  background: #fff;
  border: 1px solid #cfe3ff;
  border-radius: 12px;
  box-shadow: 0 12px 28px rgba(6, 20, 15, 0.06);
  overflow: hidden;

  display: flex;
  flex-direction: column;
  height: 100%;
  transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;

  /* 🔥 limit width */
  width: 100%;
  max-width: 340px; /* adjust smaller/bigger as needed */
}
.plan-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 44px rgba(6, 20, 15, 0.14);
  border-color: #9fd0ff;
}
/* Pricing section */
.pricing {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.pricing-title {
  font-size: clamp(22px, 3vw, 32px);
  margin: 6px 0 18px;
  line-height: 1.2;
}

/* Grid → Flex for easy centering */
.pricing-grid {
  display: flex;
  justify-content: center;   /* center the cards */
  gap: 16px;                 /* 🔥 reduced spacing */
  flex-wrap: wrap;
}

/* Pricing card */
.plan-card {
  background: #fff;
  border: 1px solid #cfe3ff;
  border-radius: 12px;
  box-shadow: 0 12px 28px rgba(6, 20, 15, 0.06);
  overflow: hidden;

  display: flex;
  flex-direction: column;
  height: 100%;
  transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;

  width: 100%;
  max-width: 320px; /* 🔥 narrower width */
}

.plan-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 44px rgba(6, 20, 15, 0.14);
  border-color: #9fd0ff;
}

/* Mobile: stack vertically */
@media (max-width: 640px) {
  .pricing-grid {
    flex-direction: column;
    align-items: center;
    gap: 14px; /* smaller gap for stacked layout */
  }
}
/* Pricing section */
.pricing {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;

  display: flex;              /* 🔥 add flex on parent */
  flex-direction: column;
  align-items: center;        /* center children (grid) */
}

.pricing-title {
  font-size: clamp(22px, 3vw, 32px);
  margin: 6px 0 18px;
  line-height: 1.2;
}

/* Flex grid for cards */
.pricing-grid {
  display: flex;
  justify-content: center;
  align-items: center;        /* 🔥 ensures vertical alignment too */
  gap: 16px;
  flex-wrap: wrap;
  width: 100%;
  max-width: 700px;           /* 🔥 keeps cards grouped in center */
}

/* Pricing card */
.plan-card {
  background: #fff;
  border: 1px solid #cfe3ff;
  border-radius: 12px;
  box-shadow: 0 12px 28px rgba(6, 20, 15, 0.06);
  overflow: hidden;

  display: flex;
  flex-direction: column;
  height: 100%;
  transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;

  width: 100%;
  max-width: 320px;
}

.plan-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 44px rgba(6, 20, 15, 0.14);
  border-color: #9fd0ff;
}

/* Mobile: stack vertically */
@media (max-width: 640px) {
  .pricing-grid {
    flex-direction: column;
    align-items: center;
    gap: 14px;
    max-width: 100%;   /* allow full width on mobile */
  }
}
/* TOOLS — exact square tiles + grid dividers */
.tools-section { width: 100%; max-width: 1200px; margin: 0 auto; }

.tools-title {
  font-weight: 600;
  font-size: clamp(16px, 2.2vw, 18px);
  text-align: center;
  margin: 0 0 10px;
  color: #111;
}

/* Grid container with outer border like screenshot */
.tools-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;                                  /* no gaps — we’ll draw dividers */
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
}

/* Each tile is a link that gets its own borders to create the inner lines */
.tool-card {
  text-decoration: none;
  color: inherit;
  background: #fff;
  display: block;
  border-left: 1px solid #e5e7eb;
  border-top: 1px solid #e5e7eb;
}

/* remove extra left border on first column (4-col grid) */
.tools-grid > .tool-card:nth-child(4n+1) { border-left: none; }
/* remove extra top border on first row (4-col grid) */
.tools-grid > .tool-card:nth-child(-n+4) { border-top: none; }

/* Inner layout: centered icon + label; square tile */
.tool-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  aspect-ratio: 1 / 1;                     /* 🔥 perfect squares */
}

/* Icon + text sizing to match the look */
.tool-icon img { width: 36px; height: 36px; object-fit: contain; }
.tool-text { font-weight: 600; color: #0f4f36; font-size: 12px; text-align: center; }

/* Subtle hover (optional) */
.tool-card:hover .tool-inner {
  background: #fafafa;
}

/* ===== Responsive: 2 columns on small screens, keep proper dividers ===== */
@media (max-width: 680px) {
  .tools-grid { grid-template-columns: repeat(2, 1fr); }

  /* recompute borders for 2-col grid */
  .tools-grid > .tool-card { border-left: 1px solid #e5e7eb; border-top: 1px solid #e5e7eb; }
  .tools-grid > .tool-card:nth-child(2n+1) { border-left: none; } /* first column */
  .tools-grid > .tool-card:nth-child(-n+2) { border-top: none; }  /* first row */

  .tool-icon img { width: 34px; height: 34px; }
  .tool-text { font-size: 12px; }
}
/* TOOLS — exact square tiles + grid dividers */
.tools-section { width: 100%; max-width: 1200px; margin: 0 auto; }

.tools-title {
  font-weight: 600;
  font-size: clamp(16px, 2.2vw, 18px);
  text-align: center;
  margin: 0 0 10px;
  color: #111;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
}

.tool-card {
  text-decoration: none;
  color: inherit;
  background: #fff;
  display: block;
  border-left: 1px solid #e5e7eb;
  border-top: 1px solid #e5e7eb;
}

/* Fix double borders */
.tools-grid > .tool-card:nth-child(4n+1) { border-left: none; }
.tools-grid > .tool-card:nth-child(-n+4) { border-top: none; }

/* Inner layout — 🔥 tighter padding */
.tool-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;               /* reduced from 8px */
  padding: 8px;           /* reduced from 12px */
  aspect-ratio: 1 / 1;
}

.tool-icon img { width: 34px; height: 34px; object-fit: contain; }
.tool-text { font-weight: 600; color: #0f4f36; font-size: 12px; text-align: center; }

.tool-card:hover .tool-inner { background: #fafafa; }

/* Responsive — 2 columns */
@media (max-width: 680px) {
  .tools-grid { grid-template-columns: repeat(2, 1fr); }
  .tools-grid > .tool-card { border-left: 1px solid #e5e7eb; border-top: 1px solid #e5e7eb; }
  .tools-grid > .tool-card:nth-child(2n+1) { border-left: none; }
  .tools-grid > .tool-card:nth-child(-n+2) { border-top: none; }

  .tool-inner { padding: 6px; gap: 4px; }  /* 🔥 even smaller on mobile */
  .tool-icon img { width: 30px; height: 30px; }
}

        .how-step {
          scroll-snap-align: start;
          flex: 0 0 260px;
          text-decoration: none;
          color: inherit;
          border-radius: 10px;
          padding: 10px 8px;
          transition: transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease;
        }
        .how-step:hover {
          transform: translateY(-4px);
          background-color: #f6fbff;
          box-shadow: 0 10px 24px rgba(12, 40, 80, 0.08);
        }
        .how-step:focus-visible { outline: 3px solid rgba(42, 163, 255, 0.45); outline-offset: 4px; }
        .how-step-icon {
          width: 100px; height: 100px; border-radius: 50%; margin: 0 auto 10px;
          display: flex; align-items: center; justify-content: center;
          background: linear-gradient(180deg, #fff 0%, #f7fbff 100%);
          border: 2px solid #e6f2ff; box-shadow: 0 8px 20px rgba(12, 40, 80, 0.06);
          transition: 250ms ease;
        }
        .how-step-icon img { width: 56%; transition: 250ms ease; }
        .how-step:hover .how-step-icon { transform: scale(1.1) translateY(-6px); box-shadow: 0 16px 32px rgba(12, 40, 80, 0.15); }
        .how-step:hover .how-step-icon img { transform: scale(1.1) rotate(-6deg); }
        .how-step-title { margin: 6px 0; font-weight: 700; color: #0f1720; }
        .how-step-desc { margin: 0; color: #475569; font-size: 14px; line-height: 1.45; }

        /* SCREEN SECTIONS */
        .screen-section {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto 60px;
          display: flex;
          justify-content: center;
        }
        .screen-card {
          width: 100%;
          background: #fff;
          border: 1px solid #e6eef0;
          border-radius: 12px;
          padding: clamp(18px, 3vw, 32px);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.06);
          text-align: center;
          transition: transform 220ms ease, box-shadow 220ms ease;
        }
        .screen-card:hover { transform: translateY(-4px); box-shadow: 0 16px 36px rgba(0, 0, 0, 0.12); }
        .screen-title { font-size: clamp(18px, 2.6vw, 24px); font-weight: 800; margin: 0 0 12px; color: #0f1720; }
        .screen-sub { font-size: 15px; line-height: 1.5; color: #475569; margin: 0 auto 18px; max-width: 760px; }
        .screen-media { display: flex; justify-content: center; align-items: center; overflow: hidden; border-radius: 10px; }
        .screen-img {
          max-width: 100%; border-radius: 10px;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
          transition: transform 220ms ease, box-shadow 220ms ease, filter 220ms ease;
        }
        .screen-img:hover { transform: translateY(-6px) scale(1.02); box-shadow: 0 18px 40px rgba(0, 0, 0, 0.15); filter: saturate(1.05); }
        @media (max-width: 768px) { .screen-sub { font-size: 14px; } }

        /* MOBILE APP */
        .mobile-inner {
          max-width: 1200px;
          width: 100%;
          display: grid;
          grid-template-columns: 360px 1fr;
          align-items: center;
          gap: clamp(20px, 4vw, 48px);
        }
        .mobile-left { display: flex; align-items: center; justify-content: center; }
        .mobile-phone { width: clamp(220px, 24vw, 280px); filter: drop-shadow(0 18px 40px rgba(2, 16, 10, 0.18)); }
        .mobile-right { width: 100%; }
        .mobile-title {
          font-weight: 700; font-size: clamp(18px, 2.1vw, 22px); line-height: 1.4; color: #0f1720;
          margin: 0 0 14px; max-width: 680px;
        }
        .mobile-features {
          display: grid; grid-template-columns: repeat(2, minmax(220px, 1fr)); gap: 12px; margin-bottom: 16px; max-width: 680px;
        }
        .m-feature { background: #fff; border: 1px solid #e7eef1; border-radius: 10px; padding: 14px 16px; box-shadow: 0 8px 22px rgba(6, 20, 15, 0.06); }
        .m-feature-title { margin: 0 0 6px; font-weight: 700; color: #0f1720; font-size: 15px; }
        .m-feature-desc { margin: 0; color: #475569; font-size: 13px; line-height: 1.45; }
        .mobile-stores { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
        .store-link { display: inline-flex; border-radius: 10px; outline: none; }
        .store-btn { width: 203px; transition: transform 220ms ease, filter 220ms ease, box-shadow 220ms ease; }
        .store-link:hover .store-btn { transform: translateY(-4px) scale(1.03); filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.16)); }
        .store-link:focus-visible { outline: 3px solid rgba(42, 163, 255, 0.55); outline-offset: 5px; border-radius: 12px; }
        @media (max-width: 980px) {
          .mobile-inner { grid-template-columns: 1fr; justify-items: center; text-align: center; }
          .mobile-features { grid-template-columns: 1fr 1fr; }
          .mobile-stores { justify-content: center; }
        }
        @media (max-width: 560px) { .mobile-features { grid-template-columns: 1fr; } .store-btn { width: 190px; } }

        /* PRICING */
        .pricing { width: 100%; max-width: 1200px; margin: 0 auto; }
        .pricing-title { text-align: center; font-size: clamp(22px, 3vw, 32px); margin: 6px 0 18px; line-height: 1.2; }
        .pricing-strong { font-weight: 800; color: #111827; }
        .pricing-subtle { color: #64748b; font-weight: 700; }
        .pricing-grid { display: grid; grid-template-columns: repeat(2, minmax(280px, 1fr)); gap: 22px; align-items: stretch; }
        .plan-card {
          overflow: hidden; display: flex; flex-direction: column; height: 100%;
          transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;
          background: #fff; border: 1px solid #cfe3ff; border-radius: 12px; box-shadow: 0 12px 28px rgba(6, 20, 15, 0.06);
        }
        .plan-card:hover { transform: translateY(-6px); box-shadow: 0 20px 44px rgba(6, 20, 15, 0.14); border-color: #9fd0ff; }
        .plan-card:focus-within { box-shadow: 0 0 0 4px rgba(42, 163, 255, 0.18), 0 20px 44px rgba(6, 20, 15, 0.14); transform: translateY(-4px); }
        .plan-head { background: #ffffff; padding: 12px 16px; border-top: 4px solid #3ba3ff; }
        .plan-head.head-alt { background: #f5f7fa; }
        .plan-name { margin: 0; font-weight: 800; text-align: center; color: #0f1720; }
        .plan-body {
          background: #0f4f36; padding: 16px; border-radius: 0 0 12px 12px; display: flex; flex-direction: column; gap: 16px; flex: 1 1 auto;
        }
          /* Features section */
.features-section {
  width: 100%;
  max-width: 1200px;
  text-align: center;
  margin: 0 auto;
}

/* Row */
.features-row {
  display: flex;
  justify-content: center;   /* center cards */
  align-items: stretch;      /* make cards equal height */
  gap: 18px;
  flex-wrap: wrap;
  margin: 0 auto;
}

/* Card */
.feature-card {
  flex: 1 1 300px;           /* equal width basis */
  max-width: 320px;          /* keeps them neat */
  text-decoration: none;
  display: flex;
  justify-content: center;
}
  /* Title */
.admin-title {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 400;                 /* regular (not bold) */
  font-size: clamp(18px, 2.4vw, 20px);
  color: #111827;
  margin: 0 0 8px;
  text-align: center;
}

/* Subtitle */
.admin-sub {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 400;                 /* same as title (regular) */
  font-size: clamp(18px, 2.4vw, 20px);
  color: #4b5563;                   /* gray text */
  line-height: 1.5;
  margin: 0 auto 20px;
  max-width: 720px;
  text-align: center;
}


/* Inner content */
.feature-card-inner {
  background: #0f4f36;
  border-radius: 12px;
  padding: 18px;
  width: 100%;
  height: 100%;              /* equal heights */
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
  box-shadow: 0 12px 28px rgba(6, 20, 15, 0.12);
  border: 4px solid #0f4f36;
  transition: 0.2s;
}

/* Hover */
.feature-card-inner:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(6, 20, 15, 0.18);
}

/* Media inside */
.feature-media {
  width: 100%;
  background: #fff;
  border-radius: 8px;
  padding: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 6px;
}

.feature-media img {
  max-width: 120px;
  display: block;
}

.feature-title {
  font-weight: 600;
  font-size: clamp(16px, 1.6vw, 20px);
  margin: 0;
  color: #fff;
}

.feature-desc {
  font-size: 14px;
  margin: 0;
  color: rgba(255, 255, 255, 0.95);
}

/* Mobile: stack vertically */
@media (max-width: 640px) {
  .features-row {
    flex-direction: column;
    align-items: center;
    gap: 14px;
  }

  .feature-card {
    max-width: 100%;
  }
}
/* Features row */
.features-row {
  display: flex;
  justify-content: center;   /* center cards */
  align-items: stretch;
  gap: 16px;                 /* tighter spacing */
  flex-wrap: wrap;
  margin: 0 auto;
}

/* Feature card */
.feature-card {
  flex: 1 1 240px;           /* 🔥 narrower base width */
  max-width: 260px;          /* 🔥 reduced max width */
  text-decoration: none;
  display: flex;
  justify-content: center;
}

/* Inner */
.feature-card-inner {
  background: #0f4f36;
  border-radius: 12px;
  padding: 16px;
  width: 100%;
  height: 100%;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
  box-shadow: 0 12px 28px rgba(6, 20, 15, 0.12);
  border: 4px solid #0f4f36;
  transition: 0.2s;
}

.feature-card-inner:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(6, 20, 15, 0.18);
}

/* Responsive stack */
@media (max-width: 640px) {
  .features-row {
    flex-direction: column;
    align-items: center;
    gap: 14px;
  }

  .feature-card {
    max-width: 100%;
  }
}
  /* ===== Footer Wrapper ===== */
.footer-wrap {
  background: #f97316;   /* solid orange background */
  padding: 48px 20px;
  color: #fff;
  border: none;          /* 🚫 remove borders so no card effect */
  box-shadow: none;      /* 🚫 remove shadows */
}

.footer {
  max-width: 1150px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 28px;
  align-items: flex-start;
}

/* ===== Typography Consistency ===== */
.footer,
.footer * {
  font-family: Poppins, system-ui, sans-serif;
  font-size: 15px;     /* uniform font size */
  font-weight: 400;    /* regular weight */
  line-height: 1.6;
  color: #fff;
}

/* Footer Titles (Quick Links, Get in Touch) */
.f-title {
  font-size: 16px;
  font-weight: 600;    /* semi-bold for section titles */
  margin-bottom: 12px;
  color: #fff;
}

/* Brand Tagline */
.brand-tag {
  font-size: 15px;
  font-weight: 400;
  margin-top: 12px;
  line-height: 1.6;
}

/* Links */
.f-link {
  color: #fff;
  text-decoration: none;
  transition: opacity 0.25s ease;
}
.f-link:hover {
  opacity: 0.8;
}

/* Contact Info */
.icon-link {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  transition: opacity 0.25s ease;
}
.icon-link:hover {
  opacity: 0.8;
}
  /* Navbar */
.site-nav {
  width: 100%;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  z-index: 50;
  margin: 0;              /* remove margin */
  padding: 0;             /* no padding outside */
}

.nav-inner {
  max-width: 1150px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;     /* controlled inner padding */
}

/* Logo */
.nav-logo {
  height: 40px;
  width: auto;
  display: block;
}

/* Links */
.nav-links {
  display: flex;
  gap: 22px;
}
.nav-link {
  font-family: Poppins, sans-serif;
  font-size: 15px;
  font-weight: 500;
  color: #111827;
  text-decoration: none;
}
.nav-link:hover { color: #f97316; }

/* CTA */
.nav-cta {
  background: #f97316;
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  padding: 10px 16px;
  border-radius: 8px;
  text-decoration: none;
  transition: transform .18s ease, background .18s ease, box-shadow .18s ease;
}
.nav-cta:hover {
  background: #ea580c;
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0,0,0,.12);
}

/* Ensure hero touches navbar (no gap) */
.hero-wrap {
  margin-top: 0 !important;
  padding-top: 0 !important;
}


/* Social Icons */
.socials {
  margin-top: 18px;
  display: flex;
  gap: 14px;
}
.soc {
  background: #fff;
  border-radius: 50%;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease, background 0.25s ease;
}
.soc:hover {
  transform: translateY(-4px);
  background: #ddd;
}
.soc-ico {
  fill: #f97316; /* orange icons */
  width: 20px;
  height: 20px;
}

/* Features row */
.features-row {
  display: flex;
  justify-content: center;   /* center cards */
  align-items: stretch;
  gap: 16px;
  flex-wrap: nowrap;         /* 🔥 force same row */
  margin: 0 auto;
  overflow-x: auto;          /* allow horizontal scroll on small screens */
  scroll-snap-type: x mandatory;
  padding-bottom: 10px;
}
  .features-heading {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 700;               /* bold */
  font-size: clamp(18px, 2.6vw, 22px); /* matches screenshot */
  line-height: 1.3;
  margin: 0 0 20px;               /* space under heading */
  color: #111827;                 /* dark gray */
  text-align: center;
}


/* Feature card */
.feature-card {
  flex: 0 0 240px;           /* 🔥 fixed smaller width */
  max-width: 240px;
  text-decoration: none;
  display: flex;
  justify-content: center;
  scroll-snap-align: start;
}

/* Inner */
.feature-card-inner {
  background: #0f4f36;
  border-radius: 12px;
  padding: 16px;
  width: 100%;
  height: 100%;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
  box-shadow: 0 12px 28px rgba(6, 20, 15, 0.12);
  border: 4px solid #0f4f36;
  transition: 0.2s;
}

.feature-card-inner:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(6, 20, 15, 0.18);
}
  /* Yellow button in hero topbar */
.cta-btn-top {
  background: #f59e0b;              /* yellow-orange */
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  padding: 8px 18px;
  border-radius: 8px;
  text-decoration: none;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.15);
  transition: transform 180ms ease, background-color 180ms ease, box-shadow 180ms ease;
}

.cta-btn-top:hover {
  background: #fbbf24;              /* brighter yellow */
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.18);
}

.cta-btn-top:active {
  background: #d97706;              /* darker orange */
  transform: translateY(-1px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.cta-btn-top:focus-visible {
  outline: 3px solid rgba(42, 163, 255, 0.6);
  outline-offset: 4px;
}
  .hero-title {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 700;
  font-size: clamp(28px, 4vw, 42px);
  line-height: 1.2;
  margin: 0;
  color: #ffffff; /* rest of the text is white */
}
  /* Add New Product image */
.admin-img {
  display: block;
  max-width: 75%;   /* shrink image to 75% of container width */
  margin: 0 auto;   /* center horizontally */
  border-radius: 8px;
}


/* 🔥 Orange highlight words */
.highlight {
  color: #f59e0b;    /* orange */
  font-weight: 700;  /* bold */
}
/* === Shiprocket promo (matches screenshot) === */
.promo-sr {
  width: 100%;
  display: flex;
  justify-content: center;
}
/* Screen section title (adjusted weight like screenshot) */
.screen-title {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 700;                 /* bold, same as screenshot */
  font-size: clamp(20px, 2.4vw, 30px);
  line-height: 1.3;
  color: #111827;
  text-align: center;
  margin: 0 0 10px;
}
.screen-sub {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 400;                   /* regular */
  font-size: clamp(15px, 2vw, 40px);  /* matches screenshot */
  line-height: 1.6;
  color: #374151;                     /* gray */
  text-align: center;
  margin: 0 auto 20px;
  max-width: 720px;                   /* keeps paragraph narrower */
}



.promo-sr-card {
  width: 100%;
  max-width: 1150px;
  background: #f7f9fc;
  border: 2px solid #2aa3ff;          /* blue outline like screenshot */
  border-radius: 12px;
  padding: clamp(22px, 4vw, 40px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.04);
}
.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding: 60px 0;
}

.hero-left {
  flex: 1;
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #fff;
  line-height: 1.2;
}

.highlight {
  color: #f59e0b; /* orange highlight */
}

.muted-note {
  margin-top: 16px;
  font-size: 14px;
  color: #ddd;
}

/* ✅ CTA button style */
.hero-cta {
  background: #fbbf24; /* yellow */
  color: #111827;      /* dark text */
  font-size: 15px;
  font-weight: 600;
  padding: 10px 20px;
  border-radius: 6px;
  text-decoration: none;
  display: inline-block;
  margin-top: 20px;
  transition: background 0.2s ease, transform 0.2s ease;
  width: auto; /* compact */
}

.hero-cta:hover {
  background: #fcd34d; /* lighter yellow on hover */
  transform: translateY(-2px);
}

.hero-right {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.firstimage {
  max-width: 100%;
  height: auto;
}
.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding: 60px 0;
}

.hero-left {
  flex: 1;
  padding-left: 40px; /* ✅ Added left padding */
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #fff;
  line-height: 1.2;
}

.highlight {
  color: #f59e0b; /* orange highlight */
}

.muted-note {
  margin-top: 16px;
  font-size: 14px;
  color: #ddd;
}

/* ✅ CTA button style */
.hero-cta {
  background: #fbbf24; /* yellow */
  color: #111827;      /* dark text */
  font-size: 15px;
  font-weight: 600;
  padding: 10px 20px;
  border-radius: 6px;
  text-decoration: none;
  display: inline-block;
  margin-top: 20px;
  transition: background 0.2s ease, transform 0.2s ease;
  width: auto; /* compact */
}

.hero-cta:hover {
  background: #fcd34d; /* lighter yellow on hover */
  transform: translateY(-2px);
}

.hero-right {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.firstimage {
  max-width: 100%;
  height: auto;
}

.promo-sr-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

/* Left cluster (title + logo) */
.promo-sr-left {
  display: flex;
  align-items: center;
  gap: clamp(10px, 1.8vw, 18px);
}

/* “WebShop With” — heavy weight & deep green like shot */
.promo-sr-title {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 700;
  font-size: clamp(22px, 3.2vw, 34px); /* scales to ~34-36px on desktop */
  color: #0f4f36;
  letter-spacing: 0.2px;
  line-height: 1.1;
}

/* Shiprocket logo size */
.promo-sr-logo {
  height: clamp(28px, 4.6vw, 64px);
  width: auto;
  object-fit: contain;
}

/* Box on the right */
.promo-sr-box {
  width: clamp(90px, 12vw, 160px);
  height: auto;
}

/* Paragraph under the row, centered and roomy like screenshot */
.promo-sr-copy {
  margin: clamp(18px, 2.6vw, 28px) auto 0;
  max-width: 940px;
  text-align: center;
  color: #374151;
  font-size: clamp(16px, 2.1vw, 30px);  /* reads ~22px on desktop */
  line-height: 1.7;
  font-weight: 500;
}

/* Hover lift for logo and box */
.hoverlift {
  transition: transform 220ms ease, filter 220ms ease, box-shadow 220ms ease;
  will-change: transform;
}
.hoverlift:hover {
  transform: translateY(-6px) scale(1.05);
  filter: drop-shadow(0 10px 16px rgba(0,0,0,0.18));
  cursor: pointer;
}

/* Mobile tweaks */
@media (max-width: 720px) {
  .promo-sr-top { flex-direction: row; }
  .promo-sr-box { width: clamp(90px, 22vw, 140px); }
  .promo-sr-copy { max-width: 100%; }
}



        .plan-list { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; color: #e7ffef; font-size: 14px; line-height: 1.5; flex: 1 1 auto; }
        .plan-list li { display: flex; gap: 10px; align-items: flex-start; }
        .plan-list i {
          display: inline-flex; align-items: center; justify-content: center; width: 20px; height: 20px; flex: 0 0 20px;
          border-radius: 6px; background: #0aa84a; color: #fff; font-style: normal; font-weight: 800; line-height: 1; margin-top: 2px;
          box-shadow: inset 0 -1px 0 rgba(0,0,0,0.15);
        }
        .plan-cta {
          display: block; width: 100%; text-align: center; background: #ffffff; color: #0f1720; padding: 12px 16px;
          border-radius: 12px; font-weight: 800; text-decoration: none; box-shadow: 0 10px 24px rgba(0, 0, 0, 0.1);
          transition: transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease; margin-top: auto;
        }
        .plan-cta:hover { transform: translateY(-3px); box-shadow: 0 18px 36px rgba(0,0,0,0.18); background: #f9fafb; }
        .plan-cta:active { transform: translateY(0); }
        .plan-cta:focus-visible { outline: 3px solid rgba(42, 163, 255, 0.6); outline-offset: 3px; }
        @media (max-width: 760px) { .pricing-grid { grid-template-columns: 1fr; } }

        /* FAQ */
        .faq { width: 100%; max-width: 1200px; margin: 0 auto; }
        .faq-title { text-align: center; font-weight: 800; font-size: clamp(20px, 2.6vw, 28px); margin: 4px 0 14px; color: #0f1720; }
        .faq-list { list-style: none; margin: 0; padding: 0; gap: 100px; }
        .faq-item {
          background: #f6f7f9; padding: 14px 16px; transition: background-color 160ms ease, transform 160ms ease, box-shadow 160ms ease;
          border-top: 1px solid #e9ecef; outline: none;
        }
        .faq-item:nth-child(even) { background: #f2f4f6; }
        .faq-item:hover { background: #eef7ff; transform: translateY(-2px); box-shadow: 0 10px 24px rgba(3, 50, 120, 0.12); }
        .faq-item:focus-visible {
          background: #e9f3ff;
          box-shadow: 0 0 0 3px rgba(42, 163, 255, 0.35) inset, 0 10px 24px rgba(3, 50, 120, 0.12);
        }
        .faq-q { font-weight: 800; color: #0f1720; margin: 0 0 6px; font-size: 15px; line-height: 1.2; }
        .faq-a { margin: 0; color: #606b7b; font-size: 13px; line-height: 1.55; }

        /* Footer */
        .footer-wrap { width: 100%; display: flex; justify-content: center; }
        .footer {
          width: 100%; max-width: 1200px; background: #ef7d0f; color: #fff; border-radius: 12px;
          padding: clamp(20px, 3vw, 36px); display: grid; grid-template-columns: 1.1fr 0.9fr 1.2fr;
          gap: clamp(18px, 4vw, 48px); position: relative; box-shadow: 0 24px 48px rgba(140, 60, 0, 0.2); min-height: 500px;
        }
        .brand-link { display: inline-flex; border-radius: 10px; }
        .brand-img {
          height: 48px; width: auto; display: block; transition: transform 220ms ease, filter 220ms ease;
          filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.15));
        }
        .brand-link:hover .brand-img { transform: translateY(-3px) scale(1.03); }
        .brand-link:focus-visible { outline: 3px solid rgba(255, 255, 255, 0.6); outline-offset: 4px; }
        .brand-tag { margin: 14px 0 0; max-width: 360px; line-height: 1.5; opacity: 0.95; }
        .f-title { margin: 0 0 10px; font-weight: 800; font-size: clamp(16px, 2vw, 22px); }
        .f-list { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; }
        .f-link {
          color: #fdfdfd; text-decoration: none; opacity: 0.95;
          transition: transform 160ms ease, opacity 160ms ease, text-shadow 160ms ease;
          display: inline-flex; align-items: center; gap: 8px;
        }
        .f-link:hover { transform: translateX(2px); opacity: 1; text-shadow: 0 1px 0 rgba(0, 0, 0, 0.15); }
        .f-link:focus-visible { outline: 3px solid rgba(255, 255, 255, 0.55); outline-offset: 3px; border-radius: 8px; padding: 2px 4px; }
        .icon-link .ico { width: 18px; display: inline-flex; justify-content: center; }
        .socials { display: flex; gap: 14px; margin-top: 16px; }
        .soc {
          width: 46px; height: 46px; border-radius: 999px; background: #fff; display: inline-flex; align-items: center; justify-content: center;
          text-decoration: none; box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
          transition: transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease, filter 180ms ease;
        }
        .soc:hover { transform: translateY(-4px); box-shadow: 0 16px 34px rgba(0, 0, 0, 0.28); filter: saturate(1.2); }
        .soc:focus-visible { outline: 3px solid rgba(255, 255, 255, 0.6); outline-offset: 3px; }
        .soc-ico { width: 22px; height: 22px; fill: #1f2937; transition: fill 160ms ease; }
        .soc:hover .soc-ico { fill: #0f4f36; }
        @media (max-width: 900px) {
          .footer { grid-template-columns: 1fr 1fr; }
          .contact { grid-column: span 2; }
        }
        @media (max-width: 600px) {
          .footer { grid-template-columns: 1fr; }
          .brand-tag { max-width: none; }
        }

        /* images global */
        img { max-width: 100%; height: auto; display: block; }

        /* ===== ADMIN SECTIONS (NEW) ===== */
        .admin-block {
          width: 100%;
          display: flex;
          justify-content: center;
          margin: 0 auto 60px;
        }
          /* FAQ section */
.faq {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.faq-title {
  text-align: center;
  font-weight: 800;
  font-size: clamp(20px, 2.6vw, 28px);
  margin: 4px 0 18px;
  color: #0f1720;
}

.faq-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;   /* 🔥 adds spacing between FAQ tiles */
}
  /* ===== MOBILE APP SECTION ===== */
.mobile-app {
  width: 100%;
  display: flex;
  justify-content: center;
}

.mobile-inner {
  width: 100%;
  max-width: 1100px;
  background: #fff;
  border: 1px solid #e5edf7;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 12px 28px rgba(6, 20, 15, 0.06);
  display: grid;
  grid-template-columns: 360px 1fr;
  align-items: center;
  gap: 32px;
  position: relative;
}

.mobile-inner::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 12px;
  box-shadow: inset 0 0 0 2px rgba(59, 163, 255, 0.35);
  pointer-events: none;
}

/* ===== Typography (make all text consistent) ===== */
.mobile-title,
.m-feature-title,
.m-feature-desc {
  font-family: Poppins, system-ui, sans-serif;
  font-size: 16px;
  font-weight: 500;          /* consistent medium weight */
  line-height: 1.6;
  color: #111827;
  margin: 0;
  text-align: left;
}

.mobile-title {
  font-size: 18px;           /* slightly larger for title */
  font-weight: 600;          /* bolder than body */
  margin-bottom: 18px;
}
  /* Title + Subtitle (same style) */
.pricing-title {
  font-family: Poppins, system-ui, sans-serif;
  font-size: clamp(20px, 2.6vw, 24px);  /* uniform size */
  font-weight: 700;                     /* medium-bold */
  color: #111827;                       /* dark gray/black */
  margin-bottom: 32px;
}
.pricing-title .pricing-strong,
.pricing-title .pricing-subtle {
  font-size: inherit;
  font-weight: inherit;
  color: inherit;
}

/* ===== Cards ===== */
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
  justify-content: center;
}

.plan-card {
  background: #0f4f36;                  /* dark green background */
  border-radius: 10px;
  overflow: hidden;
  text-align: left;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.plan-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 36px rgba(0,0,0,0.18);
}

/* Header (title inside card) */
.plan-head {
  background: #fff;
  padding: 14px;
  text-align: center;
}
.plan-name {
  font-family: Poppins, system-ui, sans-serif;
  font-size: clamp(16px, 2vw, 18px);   /* same font style */
  font-weight: 600;
  color: #111827;
  margin: 0;
}

/* Body (features) */
.plan-body {
  padding: 20px 24px;
}
.plan-list {
  list-style: none;
  margin: 0 0 20px;
  padding: 0;
  font-family: Poppins, system-ui, sans-serif;
  font-size: 15px;                     /* consistent size */
  font-weight: 400;                    /* regular */
  line-height: 1.6;
}
.plan-list li {
  margin-bottom: 10px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.plan-list i {
  color: #22c55e;                      /* green tick */
  font-style: normal;
}

/* CTA Button */
.plan-cta {
  display: block;
  text-align: center;
  background: #fff;
  color: #111827;
  font-family: Poppins, system-ui, sans-serif;
  font-size: 15px;
  font-weight: 600;
  padding: 12px;
  border-radius: 8px;
  text-decoration: none;
  transition: background 0.25s ease, transform 0.2s ease;
}
  /* Screen section image */
.screen-img {
  display: block;
  max-width: 80%;   /* shrink width to 80% of container */
  margin: 0 auto;   /* center it horizontally */
  border-radius: 8px;
}

.plan-cta:hover {
  background: #f3f4f6;
  transform: translateY(-2px);
}

/* ===== Responsive ===== */
@media (max-width: 768px) {
  .pricing-grid {
    grid-template-columns: 1fr;
  }
}

/* ===== Features ===== */
.mobile-features {
  display: grid;
  grid-template-columns: repeat(2, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
}

.m-feature {
  background: #fff;
  border: 1px solid #e6eaf0;
  border-radius: 10px;
  padding: 16px;
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
}

.m-feature:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 36px rgba(6, 20, 15, 0.14);
  border-color: #cfe3ff;
  background: #f9fbff;
}

/* Feature title inside card */
.m-feature-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 6px;
}

/* Feature description */
.m-feature-desc {
  font-size: 14px;
  font-weight: 400;
  color: #4b5563;
  line-height: 1.5;
}

/* ===== Store buttons ===== */
.store-link {
  display: inline-flex;
  margin-right: 12px;
}
.store-btn {
  width: 203px;
  transition: transform 200ms ease, box-shadow 200ms ease;
}
.store-link:hover .store-btn {
  transform: translateY(-4px) scale(1.03);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.18);
}

/* ===== Responsive ===== */
@media (max-width: 980px) {
  .mobile-inner {
    grid-template-columns: 1fr;
    text-align: center;
  }
  .mobile-title,
  .m-feature-title,
  .m-feature-desc {
    text-align: center;
  }
  .mobile-features {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 560px) {
  .mobile-features { grid-template-columns: 1fr; }
  .store-btn { width: 190px; }
}


.faq-item {
  background: #f6f7f9;
  padding: 14px 16px;
  border-radius: 10px;
  transition: background-color 160ms ease, transform 160ms ease, box-shadow 160ms ease;
  outline: none;
}

.faq-item:hover {
  background: #eef7ff;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(3, 50, 120, 0.1);
}

.faq-q {
  font-weight: 700;
  color: #0f1720;
  margin: 0 0 6px;
  font-size: 15px;
  line-height: 1.2;
}

.faq-a {
  margin: 0;
  color: #606b7b;
  font-size: 13px;
  line-height: 1.55;
}
  /* ===== NAVBAR ===== */
.site-nav {
  position: sticky;          /* stays at the top when scrolling */
  top: 0;
  z-index: 50;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  backdrop-filter: saturate(1.1) blur(6px);
  background: rgba(255,255,255,0.85);
  border: 1px solid #e6eef0;
  border-radius: 12px;
  padding: 8px 14px;
  box-shadow: 0 10px 24px rgba(0,0,0,0.06);
}

.nav-inner {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 14px;
}

.nav-brand { display: inline-flex; align-items: center; }
.nav-logo { height: 40px; width: auto; display: block; }

.nav-links {
  display: flex;
  justify-content: center;
  gap: clamp(10px, 2.5vw, 24px);
}
.nav-link {
  text-decoration: none;
  font-weight: 600;
  color: #0f1720;
  padding: 8px 6px;
  border-radius: 8px;
  transition: background-color 160ms ease, transform 160ms ease;
}
.nav-link:hover { background: #f3f4f6; transform: translateY(-1px); }
.nav-link:focus-visible { outline: 3px solid rgba(42,163,255,0.5); outline-offset: 2px; }

/* Mobile: stack or hide links if needed */
@media (max-width: 720px) {
  .nav-links { display: none; }  /* keep it simple; can add a burger later */
}

/* ===== Yellow CTA button (top-right) ===== */
.btn-cta {
  background: #fbbf24;
  color: #111827;
  font-weight: 800;
  font-size: 14px;
  padding: 10px 18px;
  border-radius: 10px;
  text-decoration: none;
  box-shadow: 0 6px 14px rgba(0,0,0,0.15);
  transition: transform 180ms ease, background-color 180ms ease, box-shadow 180ms ease;
}
.btn-cta:hover {
  background: #fcd34d;
  transform: translateY(-2px);
  box-shadow: 0 12px 20px rgba(0,0,0,0.18);
}
.btn-cta:active { background: #f59e0b; transform: translateY(0); }
.btn-cta:focus-visible { outline: 3px solid rgba(42,163,255,0.55); outline-offset: 3px; }


        .admin-card {
          width: 100%;
          max-width: 1200px;
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: clamp(20px, 3vw, 32px);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.06);
          transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;
        }
        .admin-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 44px rgba(0, 0, 0, 0.12);
          border-color: #cfe3ff;
        }
        .admin-head {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;
        }
        .admin-title {
          margin: 0;
          font-weight: 800;
          font-size: clamp(18px, 2.6vw, 24px);
          color: #0f1720;
        }
        .admin-sub {
          margin: 0 0 16px 0;
          color: #475569;
          font-size: 15px;
          line-height: 1.55;
          max-width: 820px;
          text-align:center;
        }
        .admin-ico {
          width: 28px;
          height: 28px;
          object-fit: contain;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.12));
          transition: transform 180ms ease;
        }
        .admin-card:hover .admin-ico { transform: translateY(-2px); }

        .admin-img-wrap {
          border: 1px solid var(--border);
          border-radius: 10px;
          overflow: hidden;
          background: #fff;
          padding: clamp(8px, 1vw, 12px);
        }
        .admin-img {
          width: 100%;
          border-radius: 8px;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.08);
          transition: transform 200ms ease, box-shadow 200ms ease, filter 200ms ease;
        }
        .admin-img-wrap:hover .admin-img {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 20px 44px rgba(0, 0, 0, 0.14);
          filter: saturate(1.05);
        }
          /* Hover effect for mobile app phone */
.mobile-phone {
  width: clamp(220px, 24vw, 280px);
  filter: drop-shadow(0 18px 40px rgba(2, 16, 10, 0.18));
  transition: transform 220ms ease, filter 220ms ease, box-shadow 220ms ease;
  border-radius: 12px;
}
  /* Hoverable step icons */
.how-step-icon img {
  width: 56%;
  transition: transform 250ms ease, filter 220ms ease;
}

.how-step:hover .how-step-icon img {
  transform: scale(1.15) rotate(-6deg);
  filter: saturate(1.1) drop-shadow(0 6px 12px rgba(0, 0, 0, 0.2));
}


.mobile-phone:hover {
  transform: translateY(-8px) scale(1.05) rotate(-1deg);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.2);
  filter: saturate(1.1);
}


        /* Section variants */
        .add-product-card { background: linear-gradient(180deg, #ffffff 0%, #fbfdff 100%); }
        .manage-products-card { background: linear-gradient(180deg, #ffffff 0%, #fafcfd 100%); }
        
        .hero-title {
- font-size: 42px;
+ font-size: 24px;
}

.features-heading {
- font-size: clamp(20px, 3.2vw, 36px);
+ font-size: 24px;
}
/* ===== FAQ Section ===== */
.faq {
  max-width: 1100px;
  margin: 0 auto;
  padding: 48px 20px;
  border: 2px solid #3ba3ff;       /* subtle blue outline */
  border-radius: 10px;
  background: #fff;
}

/* Title */
.faq-title {
  font-family: Poppins, system-ui, sans-serif;
  font-size: clamp(20px, 2.6vw, 22px);
  font-weight: 700;                /* bold like screenshot */
  color: #111827;
  text-align: center;
  margin: 0 0 24px;
}

/* FAQ List */
.faq-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

/* Each FAQ item */
.faq-item {
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  background: #f9fafb;            /* light gray stripe like screenshot */
  font-family: Poppins, system-ui, sans-serif;
}
.faq-item:last-child {
  border-bottom: none;
}

/* Question */
.faq-q {
  font-size: 16px;
  font-weight: 600;                /* bold for questions */
  color: #111827;
  margin-bottom: 6px;
}

/* Answer */
.faq-a {
  font-size: 14px;
  font-weight: 400;
  color: #374151;
  line-height: 1.5;
}

/* Hover/focus effect */
.faq-item:hover {
  background: #f3f4f6;
  cursor: pointer;
}
.faq-item:focus {
  outline: 2px solid #3ba3ff;
  outline-offset: 2px;
}


.tools-title {
- font-size: clamp(20px, 3vw, 36px);
+ font-size: 24px;
}

.screen-title {
- font-size: clamp(18px, 2.6vw, 24px);
+ font-size: 24px;
}
/* Admin header wrapper */
/* Admin header wrapper */
.admin-head {
  display: flex;
  flex-direction: column;
  align-items: center;   /* centers children horizontally */
  justify-content: center;
  width: 100%;
  text-align: center !important;  /* force center alignment */
  margin-bottom: 20px;
}

/* Title */
.admin-title {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 700;  /* bold */
  font-size: clamp(18px, 2.4vw, 20px);
  color: #111827;
  margin: 0 0 8px;
  text-align: center !important;   /* force center */
}
.admin-head,
.admin-sub {
  text-align: center;   /* centers both title and subtitle */
}

.admin-title {
  font-size: 22px;
  font-weight: 700;
}

.admin-sub {
  font-size: 16px;
  font-weight: 400;
  margin-top: 8px;
  color: #555;
}

/* Subtitle */
.admin-sub {
  font-family: Poppins, system-ui, sans-serif;
  font-weight: 400;  /* regular */
  font-size: clamp(16px, 2vw, 18px);
  color: #4b5563;
  margin: 0;
  line-height: 1.5;
  max-width: 720px;
  text-align: center !important;   /* force center */
}


.mobile-title {
- font-size: clamp(18px, 2.1vw, 22px);
+ font-size: 20px;   /* keep slightly smaller for readability */
}

.pricing-title {
- font-size: clamp(22px, 3vw, 32px);
+ font-size: 24px;
}

.plan-name {
- font-size: inherit;
+ font-size: 20px;
}

.faq-title {
- font-size: clamp(20px, 2.6vw, 28px);
+ font-size: 22px;
}
.nav-logo {
  height: 40px;
  width: auto;
  filter: brightness(0) saturate(100%) invert(19%) sepia(71%) saturate(464%) hue-rotate(103deg) brightness(95%) contrast(92%);
}



.admin-title {
- font-size: clamp(18px, 2.6vw, 24px);
+ font-size: 22px;
}

      `}</style>
    </>
  );
}
