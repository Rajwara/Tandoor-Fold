import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Home | WRAPSTREET" },
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__stage">
          <div className="slide slide--split on">
            <div className="split-copy">
              <h1>
                Real Ingredients.
                <br />
                <span>Real Flavour.</span>
              </h1>
              <p>Introduce your newest menu item here in one or two short lines.</p>
            </div>
            <div className="split-band" />
            <div className="split-product">
              <img
                src="/assets/img/hero-1-product.png"
                width="1000"
                height="1000"
                alt="Hero slide 1, main product"
                loading="lazy"
                id="hero-main"
              />
              <span className="hand swap-note">New!</span>
            </div>
            <div className="split-thumbs">
              <button className="thumb-btn on" data-swap="/assets/img/hero-1-thumb-1.png">
                <img
                  src="/assets/img/hero-1-thumb-1.png"
                  width="600"
                  height="360"
                  alt="Hero slide 1, thumbnail 1"
                  loading="lazy"
                />
              </button>
              <button className="thumb-btn" data-swap="/assets/img/hero-1-thumb-2.png">
                <img
                  src="/assets/img/hero-1-thumb-2.png"
                  width="600"
                  height="360"
                  alt="Hero slide 1, thumbnail 2"
                  loading="lazy"
                />
              </button>
              <button className="thumb-btn" data-swap="/assets/img/hero-1-thumb-3.png">
                <img
                  src="/assets/img/hero-1-thumb-3.png"
                  width="600"
                  height="360"
                  alt="Hero slide 1, thumbnail 3"
                  loading="lazy"
                />
              </button>
              <span className="hand click-note">Click to order</span>
            </div>
          </div>
          <div className="slide">
            <img
              src="/assets/img/hero-2.jpg"
              width="2960"
              height="1400"
              alt="Hero slide 2, full background"
              loading="lazy"
            />
            <div className="slide__copy">
              <h2>
                Big Groups.
                <br />
                Big Flavour.
              </h2>
              <p>From team lunches to full events, tell guests how your catering works.</p>
              <div className="slide__cta">
                <Link className="btn" href="/catering">
                  <span className="btn__t">Cater Now</span>
                  <svg
                    className="btn__a"
                    aria-hidden="true"
                    width="18"
                    height="12"
                    viewBox="0 0 22 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M1 7h19M14 1l6 6-6 6" />
                  </svg>
                </Link>
                <Link className="btn btn--white" href="/catering">
                  <span className="btn__t">Corporate Catering</span>
                  <svg
                    className="btn__a"
                    aria-hidden="true"
                    width="18"
                    height="12"
                    viewBox="0 0 22 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M1 7h19M14 1l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
          <div className="slide">
            <img
              src="/assets/img/hero-3.jpg"
              width="2960"
              height="1400"
              alt="Hero slide 3, full background"
              loading="lazy"
            />
            <div className="slide__copy">
              <h2>
                Eat More.
                <br />
                Earn More.
              </h2>
              <p>Promote your rewards programme here.</p>
              <div className="slide__cta">
                <Link className="btn btn--white" href="/rewards">
                  <span className="btn__t">Earn Now</span>
                  <svg
                    className="btn__a"
                    aria-hidden="true"
                    width="18"
                    height="12"
                    viewBox="0 0 22 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M1 7h19M14 1l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
          <div className="slide">
            <img
              src="/assets/img/hero-4.jpg"
              width="2960"
              height="1400"
              alt="Hero slide 4, full background"
              loading="lazy"
            />
            <div className="slide__copy">
              <h2>
                Piled
                <br />
                High!
              </h2>
              <p>Describe the dish people come back for.</p>
              <div className="slide__cta">
                <Link className="btn btn--white" href="/menu">
                  <span className="btn__t">Explore Full Menu</span>
                  <svg
                    className="btn__a"
                    aria-hidden="true"
                    width="18"
                    height="12"
                    viewBox="0 0 22 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M1 7h19M14 1l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="hero__ctrl">
          <button className="pause" />
          <button className="dash" aria-label="Go to slide 1">
            <i>
              <b />
            </i>
          </button>
          <button className="dash" aria-label="Go to slide 2">
            <i>
              <b />
            </i>
          </button>
          <button className="dash" aria-label="Go to slide 3">
            <i>
              <b />
            </i>
          </button>
          <button className="dash" aria-label="Go to slide 4">
            <i>
              <b />
            </i>
          </button>
        </div>
        <a className="scroll-badge" href="#about" aria-label="Scroll down">
          <svg viewBox="0 0 112 112">
            <defs>
              <path id="circ" d="M56 56m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
            </defs>
            <circle cx="56" cy="56" r="55" fill="#fff" />
            <text fontFamily="Body,sans-serif" fontWeight="600" fontSize="11.5" letterSpacing="4.4" fill="#e0a800">
              <textPath href="#circ">SCROLL • SCROLL • SCROLL • SCROLL • SCROLL •</textPath>
            </text>
          </svg>
          <b />
        </a>
      </section>{" "}
      <section className="section about" id="about" data-tilt="">
        <div className="wrap">
          {" "}
          <h2 className="title center" data-reveal="up" style={{ "--i": "0" }}>
            Cooked With Care<small>Since Day One</small>
          </h2>{" "}
          <div className="about__grid">
            <div className="polaroids" data-reveal="left" style={{ "--i": "0" }}>
              <div className="polaroid p1">
                <video
                  poster="/assets/img/about-card-1.jpg"
                  data-src="/assets/video/about-card-1.mp4"
                  muted
                  loop
                  playsInline
                  aria-label="About, photo card 1"
                />
                <button className="sound" aria-label="Toggle sound">
                  ♪
                </button>
              </div>
              <div className="polaroid p2">
                <video
                  poster="/assets/img/about-card-2.jpg"
                  data-src="/assets/video/about-card-2.mp4"
                  muted
                  loop
                  playsInline
                  aria-label="About, photo card 2"
                />
                <button className="sound" aria-label="Toggle sound">
                  ♪
                </button>
              </div>
              <div className="polaroid p3">
                <video
                  poster="/assets/img/about-card-3.jpg"
                  data-src="/assets/video/about-card-3.mp4"
                  muted
                  loop
                  playsInline
                  aria-label="About, photo card 3"
                />
                <button className="sound" aria-label="Toggle sound">
                  ♪
                </button>
              </div>
              <div className="reviews">
                <svg
                  className="curve"
                  width="58"
                  height="40"
                  viewBox="0 0 58 40"
                  fill="none"
                  stroke="#f40033"
                  strokeWidth="2"
                >
                  <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
                </svg>
                <div>
                  <div className="stars" aria-hidden="true">
                    ★★★★★
                  </div>
                  <span className="hand">0,000+ Reviews</span>
                </div>
              </div>
            </div>{" "}
            <div data-reveal="right" style={{ "--i": "0" }}>
              <p>
                Tell your story here. Share how the restaurant started, who cooks the food and why people keep coming
                back.
              </p>
              <Link className="btn btn--wide" href="/about">
                <span className="btn__t">About Us</span>
                <svg
                  className="btn__a"
                  aria-hidden="true"
                  width="18"
                  height="12"
                  viewBox="0 0 22 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M1 7h19M14 1l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>{" "}
        </div>
      </section>{" "}
      <section className="signature" data-tilt="">
        <h2 className="title center" data-reveal="up" style={{ "--i": "0" }}>
          <span className="y">Signature</span>
          <small className="w">Creations</small>
        </h2>
        <div className="sig-stage" data-in="">
          <img
            src="/assets/img/signature-stage.jpg"
            width="1920"
            height="1210"
            alt="Signature Creations, full stage"
            loading="lazy"
          />
          <button
            className="hot hot--r"
            style={{ left: "16%", top: "44%", width: "18%", height: "22%" }}
            aria-label="Dish One"
          >
            <span className="pop">
              <span className="pop__name hand">Dish One</span>
              <svg
                className="curve"
                width="58"
                height="40"
                viewBox="0 0 58 40"
                fill="none"
                stroke="#f40033"
                strokeWidth="2"
              >
                <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
              </svg>
              <img
                src="/assets/img/sig-dish-1.png"
                width="880"
                height="540"
                alt="Signature hover pop-up 1"
                loading="lazy"
              />
            </span>
          </button>
          <button
            className="hot hot--r"
            style={{ left: "4%", top: "62%", width: "26%", height: "26%" }}
            aria-label="Dish Two"
          >
            <span className="pop">
              <span className="pop__name hand">Dish Two</span>
              <svg
                className="curve"
                width="58"
                height="40"
                viewBox="0 0 58 40"
                fill="none"
                stroke="#f40033"
                strokeWidth="2"
              >
                <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
              </svg>
              <img
                src="/assets/img/sig-dish-2.png"
                width="880"
                height="540"
                alt="Signature hover pop-up 2"
                loading="lazy"
              />
            </span>
          </button>
          <button
            className="hot hot--r"
            style={{ left: "32%", top: "14%", width: "18%", height: "20%" }}
            aria-label="Dish Three"
          >
            <span className="pop">
              <span className="pop__name hand">Dish Three</span>
              <svg
                className="curve"
                width="58"
                height="40"
                viewBox="0 0 58 40"
                fill="none"
                stroke="#f40033"
                strokeWidth="2"
              >
                <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
              </svg>
              <img
                src="/assets/img/sig-dish-3.png"
                width="880"
                height="540"
                alt="Signature hover pop-up 3"
                loading="lazy"
              />
            </span>
          </button>
          <button
            className="hot hot--l"
            style={{ left: "58%", top: "12%", width: "16%", height: "20%" }}
            aria-label="Dish Four"
          >
            <span className="pop">
              <span className="pop__name hand">Dish Four</span>
              <svg
                className="curve"
                width="58"
                height="40"
                viewBox="0 0 58 40"
                fill="none"
                stroke="#f40033"
                strokeWidth="2"
              >
                <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
              </svg>
              <img
                src="/assets/img/sig-dish-4.png"
                width="880"
                height="540"
                alt="Signature hover pop-up 4"
                loading="lazy"
              />
            </span>
          </button>
          <button
            className="hot hot--l"
            style={{ left: "77%", top: "46%", width: "18%", height: "22%" }}
            aria-label="Dish Five"
          >
            <span className="pop">
              <span className="pop__name hand">Dish Five</span>
              <svg
                className="curve"
                width="58"
                height="40"
                viewBox="0 0 58 40"
                fill="none"
                stroke="#f40033"
                strokeWidth="2"
              >
                <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
              </svg>
              <img
                src="/assets/img/sig-dish-5.png"
                width="880"
                height="540"
                alt="Signature hover pop-up 5"
                loading="lazy"
              />
            </span>
          </button>
          <button
            className="hot hot--l"
            style={{ left: "67%", top: "66%", width: "18%", height: "24%" }}
            aria-label="Dish Six"
          >
            <span className="pop">
              <span className="pop__name hand">Dish Six</span>
              <svg
                className="curve"
                width="58"
                height="40"
                viewBox="0 0 58 40"
                fill="none"
                stroke="#f40033"
                strokeWidth="2"
              >
                <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
              </svg>
              <img
                src="/assets/img/sig-dish-6.png"
                width="880"
                height="540"
                alt="Signature hover pop-up 6"
                loading="lazy"
              />
            </span>
          </button>
          <button
            className="hot hot--r"
            style={{ left: "34%", top: "56%", width: "30%", height: "34%" }}
            aria-label="Dish Seven"
          >
            <span className="pop">
              <span className="pop__name hand">Dish Seven</span>
              <svg
                className="curve"
                width="58"
                height="40"
                viewBox="0 0 58 40"
                fill="none"
                stroke="#f40033"
                strokeWidth="2"
              >
                <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
              </svg>
              <img
                src="/assets/img/sig-dish-7.png"
                width="880"
                height="540"
                alt="Signature hover pop-up 7"
                loading="lazy"
              />
            </span>
          </button>
        </div>
      </section>{" "}
      <section className="section menu-sec" data-tilt="">
        <div className="wrap">
          <h2 className="title center" data-reveal="up" style={{ "--i": "0" }}>
            <small>WRAPSTREET</small>
            <span className="y menu-word">Menu</span>
          </h2>
          <div className="tiles">
            <Link className="tile" href="/menu" data-reveal="zoom" style={{ "--i": "0" }}>
              <img
                src="/assets/img/menu-tile-bowls.jpg"
                width="700"
                height="740"
                alt="Menu grid, bowls tile"
                loading="lazy"
              />
              <span>Bowls</span>
            </Link>
            <Link className="tile" href="/menu" data-reveal="zoom" style={{ "--i": "1" }}>
              <img
                src="/assets/img/menu-tile-sandwiches.jpg"
                width="700"
                height="740"
                alt="Menu grid, sandwiches tile"
                loading="lazy"
              />
              <span>Sandwiches</span>
            </Link>
            <Link className="tile" href="/menu" data-reveal="zoom" style={{ "--i": "2" }}>
              <img
                src="/assets/img/menu-tile-platters.jpg"
                width="1400"
                height="740"
                alt="Menu grid, platters tile"
                loading="lazy"
              />
              <span>Family Platters</span>
            </Link>
            <Link className="tile" href="/menu" data-reveal="zoom" style={{ "--i": "3" }}>
              <img
                src="/assets/img/menu-tile-veggie.jpg"
                width="960"
                height="740"
                alt="Menu grid, veggie tile"
                loading="lazy"
              />
              <span>Veggie Menu</span>
            </Link>
            <Link className="tile" href="/menu" data-reveal="zoom" style={{ "--i": "4" }}>
              <img
                src="/assets/img/menu-tile-combos.jpg"
                width="960"
                height="740"
                alt="Menu grid, combos tile"
                loading="lazy"
              />
              <span>Combos</span>
            </Link>
            <Link className="tile" href="/menu" data-reveal="zoom" style={{ "--i": "5" }}>
              <img
                src="/assets/img/menu-tile-kids.jpg"
                width="960"
                height="740"
                alt="Menu grid, kids tile"
                loading="lazy"
              />
              <span>Kids Menu</span>
            </Link>
          </div>
          <div className="center" style={{ marginTop: "36px" }} data-reveal="up">
            <Link className="btn btn--wide" href="/menu">
              <span className="btn__t">View Full Menu</span>
              <svg
                className="btn__a"
                aria-hidden="true"
                width="18"
                height="12"
                viewBox="0 0 22 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 7h19M14 1l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>{" "}
      <section className="bts" data-reveal="zoom" style={{ "--i": "0" }}>
        <video
          poster="/assets/img/bts-reel-poster.jpg"
          data-src="/assets/video/bts-reel.mp4"
          muted
          loop
          playsInline
          aria-label="Behind-the-scenes video block"
        />
      </section>{" "}
      <section className="section">
        <div className="near">
          <div className="near__col">
            <div className="spot" data-reveal="left" style={{ "--i": "0" }}>
              <div className="flipwrap" style={{ "--rot": "-5deg" }}>
                <div className="flip">
                  <div className="flip__f">
                    <img
                      src="/assets/img/location-1.jpg"
                      width="1200"
                      height="900"
                      alt="Near You, flip card 1"
                      loading="lazy"
                    />
                  </div>
                  <div className="flip__b">
                    <p>100 Sample Street, Your City, 00000</p>
                    <p>+1 555-0100</p>
                    <Link className="btn" href="/locations">
                      <span className="btn__t">More Details</span>
                      <svg
                        className="btn__a"
                        aria-hidden="true"
                        width="18"
                        height="12"
                        viewBox="0 0 22 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M1 7h19M14 1l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              <span className="hand spot__lab">
                <svg
                  className="curve"
                  width="58"
                  height="40"
                  viewBox="0 0 58 40"
                  fill="none"
                  stroke="#f40033"
                  strokeWidth="2"
                >
                  <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
                </svg>
                Location One
              </span>
            </div>
            <div className="spot" data-reveal="left" style={{ "--i": "1" }}>
              <div className="flipwrap" style={{ "--rot": "3deg" }}>
                <div className="flip">
                  <div className="flip__f">
                    <img
                      src="/assets/img/location-2.jpg"
                      width="1200"
                      height="900"
                      alt="Near You, flip card 2"
                      loading="lazy"
                    />
                  </div>
                  <div className="flip__b">
                    <p>111 Sample Street, Your City, 00000</p>
                    <p>+1 555-0101</p>
                    <Link className="btn" href="/locations">
                      <span className="btn__t">More Details</span>
                      <svg
                        className="btn__a"
                        aria-hidden="true"
                        width="18"
                        height="12"
                        viewBox="0 0 22 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M1 7h19M14 1l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              <span className="hand spot__lab">
                <svg
                  className="curve"
                  width="58"
                  height="40"
                  viewBox="0 0 58 40"
                  fill="none"
                  stroke="#f40033"
                  strokeWidth="2"
                >
                  <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
                </svg>
                Location Two
              </span>
            </div>
            <div className="spot" data-reveal="left" style={{ "--i": "2" }}>
              <div className="flipwrap" style={{ "--rot": "-3deg" }}>
                <div className="flip">
                  <div className="flip__f">
                    <img
                      src="/assets/img/location-3.jpg"
                      width="1200"
                      height="900"
                      alt="Near You, flip card 3"
                      loading="lazy"
                    />
                  </div>
                  <div className="flip__b">
                    <p>122 Sample Street, Your City, 00000</p>
                    <p>+1 555-0102</p>
                    <Link className="btn" href="/locations">
                      <span className="btn__t">More Details</span>
                      <svg
                        className="btn__a"
                        aria-hidden="true"
                        width="18"
                        height="12"
                        viewBox="0 0 22 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M1 7h19M14 1l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              <span className="hand spot__lab">
                <svg
                  className="curve"
                  width="58"
                  height="40"
                  viewBox="0 0 58 40"
                  fill="none"
                  stroke="#f40033"
                  strokeWidth="2"
                >
                  <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
                </svg>
                Location Three
              </span>
            </div>
            <div className="spot" data-reveal="left" style={{ "--i": "3" }}>
              <div className="flipwrap" style={{ "--rot": "4deg" }}>
                <div className="flip">
                  <div className="flip__f">
                    <img
                      src="/assets/img/location-4.jpg"
                      width="1200"
                      height="900"
                      alt="Near You, flip card 4"
                      loading="lazy"
                    />
                  </div>
                  <div className="flip__b">
                    <p>133 Sample Street, Your City, 00000</p>
                    <p>+1 555-0103</p>
                    <Link className="btn" href="/locations">
                      <span className="btn__t">More Details</span>
                      <svg
                        className="btn__a"
                        aria-hidden="true"
                        width="18"
                        height="12"
                        viewBox="0 0 22 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M1 7h19M14 1l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              <span className="hand spot__lab">
                <svg
                  className="curve"
                  width="58"
                  height="40"
                  viewBox="0 0 58 40"
                  fill="none"
                  stroke="#f40033"
                  strokeWidth="2"
                >
                  <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
                </svg>
                Location Four
              </span>
            </div>
          </div>{" "}
          <div className="near__mid center" data-tilt="">
            <div className="pins">
              <svg width="34" height="48" viewBox="0 0 30 42" fill="#fff" stroke="currentColor" strokeWidth="2">
                <path d="M15 1C7 1 1 7 1 15c0 11 14 26 14 26s14-15 14-26C29 7 23 1 15 1z" />
                <circle cx="15" cy="15" r="5" />
              </svg>
              <svg
                className="pinpath"
                width="46"
                height="30"
                viewBox="0 0 46 30"
                fill="none"
                stroke="#f40033"
                strokeDasharray="3 4"
                strokeWidth="1.5"
              >
                <path d="M2 2c6 26 30 28 42 8" />
              </svg>
              <svg width="30" height="42" viewBox="0 0 30 42" fill="#fff" stroke="currentColor" strokeWidth="2">
                <path d="M15 1C7 1 1 7 1 15c0 11 14 26 14 26s14-15 14-26C29 7 23 1 15 1z" />
                <circle cx="15" cy="15" r="5" />
              </svg>
            </div>
            <h2 className="title" data-reveal="up" style={{ "--i": "0" }}>
              WRAPSTREET
              <small>
                <span className="y">Near</span> <span className="r">You</span>
              </small>
            </h2>
            <p style={{ margin: "12px 0 22px" }} data-reveal="up">
              Add a line about where you operate.
            </p>
            <Link className="btn" style={{ width: "100%" }} href="/locations">
              <span className="btn__t">See All Locations</span>
              <svg
                className="btn__a"
                aria-hidden="true"
                width="18"
                height="12"
                viewBox="0 0 22 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 7h19M14 1l6 6-6 6" />
              </svg>
            </Link>
          </div>{" "}
          <div className="near__col near__col--r">
            <div className="spot" data-reveal="right" style={{ "--i": "0" }}>
              <div className="flipwrap" style={{ "--rot": "5deg" }}>
                <div className="flip">
                  <div className="flip__f">
                    <img
                      src="/assets/img/location-5.jpg"
                      width="1200"
                      height="900"
                      alt="Near You, flip card 5"
                      loading="lazy"
                    />
                  </div>
                  <div className="flip__b">
                    <p>144 Sample Street, Your City, 00000</p>
                    <p>+1 555-0104</p>
                    <Link className="btn" href="/locations">
                      <span className="btn__t">More Details</span>
                      <svg
                        className="btn__a"
                        aria-hidden="true"
                        width="18"
                        height="12"
                        viewBox="0 0 22 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M1 7h19M14 1l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              <span className="hand spot__lab">
                <svg
                  className="curve"
                  width="58"
                  height="40"
                  viewBox="0 0 58 40"
                  fill="none"
                  stroke="#f40033"
                  strokeWidth="2"
                >
                  <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
                </svg>
                Location Five
              </span>
            </div>
            <div className="spot" data-reveal="right" style={{ "--i": "1" }}>
              <div className="flipwrap" style={{ "--rot": "-3deg" }}>
                <div className="flip">
                  <div className="flip__f">
                    <img
                      src="/assets/img/location-6.jpg"
                      width="1200"
                      height="900"
                      alt="Near You, flip card 6"
                      loading="lazy"
                    />
                  </div>
                  <div className="flip__b">
                    <p>155 Sample Street, Your City, 00000</p>
                    <p>+1 555-0105</p>
                    <Link className="btn" href="/locations">
                      <span className="btn__t">More Details</span>
                      <svg
                        className="btn__a"
                        aria-hidden="true"
                        width="18"
                        height="12"
                        viewBox="0 0 22 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M1 7h19M14 1l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              <span className="hand spot__lab">
                <svg
                  className="curve"
                  width="58"
                  height="40"
                  viewBox="0 0 58 40"
                  fill="none"
                  stroke="#f40033"
                  strokeWidth="2"
                >
                  <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
                </svg>
                Location Six
              </span>
            </div>
            <div className="spot" data-reveal="right" style={{ "--i": "2" }}>
              <div className="flipwrap" style={{ "--rot": "4deg" }}>
                <div className="flip">
                  <div className="flip__f">
                    <img
                      src="/assets/img/location-7.jpg"
                      width="1200"
                      height="900"
                      alt="Near You, flip card 7"
                      loading="lazy"
                    />
                  </div>
                  <div className="flip__b">
                    <p>166 Sample Street, Your City, 00000</p>
                    <p>+1 555-0106</p>
                    <Link className="btn" href="/locations">
                      <span className="btn__t">More Details</span>
                      <svg
                        className="btn__a"
                        aria-hidden="true"
                        width="18"
                        height="12"
                        viewBox="0 0 22 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M1 7h19M14 1l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              <span className="hand spot__lab">
                <svg
                  className="curve"
                  width="58"
                  height="40"
                  viewBox="0 0 58 40"
                  fill="none"
                  stroke="#f40033"
                  strokeWidth="2"
                >
                  <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
                </svg>
                Location Seven
              </span>
            </div>
            <div className="spot" data-reveal="right" style={{ "--i": "3" }}>
              <div className="flipwrap" style={{ "--rot": "-4deg" }}>
                <div className="flip">
                  <div className="flip__f">
                    <img
                      src="/assets/img/location-8.jpg"
                      width="1200"
                      height="900"
                      alt="Near You, flip card 8"
                      loading="lazy"
                    />
                  </div>
                  <div className="flip__b">
                    <p>177 Sample Street, Your City, 00000</p>
                    <p>+1 555-0107</p>
                    <Link className="btn" href="/locations">
                      <span className="btn__t">More Details</span>
                      <svg
                        className="btn__a"
                        aria-hidden="true"
                        width="18"
                        height="12"
                        viewBox="0 0 22 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M1 7h19M14 1l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              <span className="hand spot__lab">
                <svg
                  className="curve"
                  width="58"
                  height="40"
                  viewBox="0 0 58 40"
                  fill="none"
                  stroke="#f40033"
                  strokeWidth="2"
                >
                  <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
                </svg>
                Location Eight
              </span>
            </div>
            <div className="spot" data-reveal="right" style={{ "--i": "0" }}>
              <div className="flipwrap" style={{ "--rot": "3deg" }}>
                <div className="flip">
                  <div className="flip__f">
                    <img
                      src="/assets/img/location-9.jpg"
                      width="1200"
                      height="900"
                      alt="Near You, flip card 9"
                      loading="lazy"
                    />
                  </div>
                  <div className="flip__b">
                    <p>188 Sample Street, Your City, 00000</p>
                    <p>+1 555-0108</p>
                    <Link className="btn" href="/locations">
                      <span className="btn__t">More Details</span>
                      <svg
                        className="btn__a"
                        aria-hidden="true"
                        width="18"
                        height="12"
                        viewBox="0 0 22 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M1 7h19M14 1l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              <span className="hand spot__lab">
                <svg
                  className="curve"
                  width="58"
                  height="40"
                  viewBox="0 0 58 40"
                  fill="none"
                  stroke="#f40033"
                  strokeWidth="2"
                >
                  <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
                </svg>
                Location Nine
              </span>
            </div>
          </div>
        </div>
      </section>{" "}
      <section className="yellow" data-tilt="">
        <div className="wrap">
          {" "}
          <h2 className="title" data-reveal="up" style={{ "--i": "0" }}>
            Franchise with<small className="w">WRAPSTREET</small>
          </h2>{" "}
          <p className="lead" style={{ marginTop: "12px" }} data-reveal="up">
            Add your franchise pitch here.
          </p>{" "}
          <div className="split">
            <div className="photo tilt-l" style={{ height: "clamp(280px,34vw,420px)" }} data-reveal="left">
              <img
                src="/assets/img/franchise-1.jpg"
                width="1200"
                height="1100"
                alt="Franchise block, left photo"
                loading="lazy"
              />
            </div>
            <div className="photo tilt-r" style={{ height: "clamp(280px,34vw,420px)" }} data-reveal="right">
              <img
                src="/assets/img/franchise-2.jpg"
                width="1200"
                height="1100"
                alt="Franchise block, right photo"
                loading="lazy"
              />
            </div>
          </div>{" "}
          <div className="center" style={{ marginTop: "32px" }} data-reveal="up">
            <Link className="btn" href="/franchise">
              <span className="btn__t">Become a Franchise Partner</span>
              <svg
                className="btn__a"
                aria-hidden="true"
                width="18"
                height="12"
                viewBox="0 0 22 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 7h19M14 1l6 6-6 6" />
              </svg>
            </Link>
          </div>{" "}
          <div className="split" style={{ marginTop: "64px" }}>
            <div className="photo tilt-l" style={{ height: "clamp(280px,30vw,360px)" }} data-reveal="left">
              <img
                src="/assets/img/catering-1.jpg"
                width="1200"
                height="800"
                alt="Catering block, photo"
                loading="lazy"
              />
            </div>{" "}
            <div className="cater-card tilt-r" data-reveal="right" style={{ "--i": "0" }}>
              <span className="bubble hand">
                Got a<br />
                big event?
              </span>
              <h2 className="title">
                WRAPSTREET<small className="y">Catering</small>
              </h2>
              <p>Add your catering pitch here.</p>
              <Link className="btn" href="/catering">
                <span className="btn__t">Order for Your Event</span>
                <svg
                  className="btn__a"
                  aria-hidden="true"
                  width="18"
                  height="12"
                  viewBox="0 0 22 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M1 7h19M14 1l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>{" "}
        </div>
      </section>
      <section className="testi on-red" data-tilt="">
        <div className="testi__band">
          <img src="/assets/img/testi-band.jpg" width="2880" height="500" alt="Reviews, top band" loading="lazy" />
        </div>{" "}
        <div className="testi__head">
          <span className="bub hand" style={{ left: "18%" }}>
            So good
          </span>
          <span className="bub hand b2" style={{ right: "18%" }}>
            Yummy!
          </span>{" "}
          <h2 className="title" data-reveal="up" style={{ "--i": "0" }}>
            <span className="y">Kind</span> <span className="w">Words</span>
          </h2>
          <p data-reveal="up" style={{ "--i": "1" }}>
            What our guests say.
          </p>
        </div>{" "}
        <div className="testi__ctrl">
          <button className="arrow-btn prev" data-rail="#reviews" data-dir="-1" aria-label="Previous">
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 7H2M8 1 2 7l6 6" />
            </svg>
          </button>
          <button className="arrow-btn next" data-rail="#reviews" data-dir="1" aria-label="Next">
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 7h19M14 1l6 6-6 6" />
            </svg>
          </button>
        </div>{" "}
        <div className="rail" id="reviews">
          <article className="review">
            <div className="stars" aria-hidden="true">
              ★★★★★
            </div>
            <p>
              Placeholder review text. Replace this with a real review from one of your customers, used with their
              permission.
            </p>
            <small>Customer name</small>
          </article>
          <article className="review">
            <div className="stars" aria-hidden="true">
              ★★★★★
            </div>
            <p>
              Placeholder review text. Replace this with a real review from one of your customers, used with their
              permission.
            </p>
            <small>Customer name</small>
          </article>
          <article className="review">
            <div className="stars" aria-hidden="true">
              ★★★★★
            </div>
            <p>
              Placeholder review text. Replace this with a real review from one of your customers, used with their
              permission.
            </p>
            <small>Customer name</small>
          </article>
          <article className="review">
            <div className="stars" aria-hidden="true">
              ★★★★★
            </div>
            <p>
              Placeholder review text. Replace this with a real review from one of your customers, used with their
              permission.
            </p>
            <small>Customer name</small>
          </article>
          <article className="review">
            <div className="stars" aria-hidden="true">
              ★★★★★
            </div>
            <p>
              Placeholder review text. Replace this with a real review from one of your customers, used with their
              permission.
            </p>
            <small>Customer name</small>
          </article>
          <article className="review">
            <div className="stars" aria-hidden="true">
              ★★★★★
            </div>
            <p>
              Placeholder review text. Replace this with a real review from one of your customers, used with their
              permission.
            </p>
            <small>Customer name</small>
          </article>
          <article className="review">
            <div className="stars" aria-hidden="true">
              ★★★★★
            </div>
            <p>
              Placeholder review text. Replace this with a real review from one of your customers, used with their
              permission.
            </p>
            <small>Customer name</small>
          </article>
          <article className="review">
            <div className="stars" aria-hidden="true">
              ★★★★★
            </div>
            <p>
              Placeholder review text. Replace this with a real review from one of your customers, used with their
              permission.
            </p>
            <small>Customer name</small>
          </article>
          <article className="review">
            <div className="stars" aria-hidden="true">
              ★★★★★
            </div>
            <p>
              Placeholder review text. Replace this with a real review from one of your customers, used with their
              permission.
            </p>
            <small>Customer name</small>
          </article>
        </div>
      </section>
      <section className="section" data-tilt="">
        <div className="wrap">
          <div className="blog-head">
            <div>
              <h2 className="title" data-reveal="up" style={{ "--i": "0" }}>
                The WRAPSTREET <span className="y">Blog</span>
              </h2>
              <p className="lead" style={{ marginTop: "12px" }}>
                Add a line about your blog here.
              </p>
            </div>
            <div style={{ display: "flex" }}>
              <button className="arrow-btn prev" data-rail="#blogRail" data-dir="-1" aria-label="Previous">
                <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 7H2M8 1 2 7l6 6" />
                </svg>
              </button>
              <button className="arrow-btn next" data-rail="#blogRail" data-dir="1" aria-label="Next">
                <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 7h19M14 1l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
          <div className="pills" data-filter-group="#blogRail">
            <button className="pill on" data-filter="all">
              All
            </button>
            <button className="pill" data-filter="Recipes & Tips">
              Recipes & Tips
            </button>
            <button className="pill" data-filter="Catering">
              Catering
            </button>
            <button className="pill" data-filter="Signature Dishes">
              Signature Dishes
            </button>
            <button className="pill" data-filter="Local Scene">
              Local Scene
            </button>
            <button className="pill" data-filter="Origins & Culture">
              Origins & Culture
            </button>
            <button className="pill" data-filter="Franchise">
              Franchise
            </button>
            <button className="pill" data-filter="Deals">
              Deals
            </button>
          </div>
        </div>{" "}
        <div className="rail blog-rail" id="blogRail">
          <Link className="note" data-cat="Recipes & Tips" href="/blog-post">
            <svg className="clip" viewBox="0 0 30 64" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 50V16a7 7 0 0 1 14 0v36a10 10 0 0 1-20 0V22" />
            </svg>
            <div className="note__img">
              <img src="/assets/img/blog-1.jpg" width="900" height="1000" alt="Blog card 1" loading="lazy" />
              <span className="tag">Recipes & Tips</span>
            </div>
            <h3>Sample recipe article title goes here</h3>
            <em>Read More</em>
          </Link>
          <Link className="note" data-cat="Catering" href="/blog-post">
            <svg className="clip" viewBox="0 0 30 64" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 50V16a7 7 0 0 1 14 0v36a10 10 0 0 1-20 0V22" />
            </svg>
            <div className="note__img">
              <img src="/assets/img/blog-2.jpg" width="900" height="1000" alt="Blog card 2" loading="lazy" />
              <span className="tag">Catering</span>
            </div>
            <h3>Sample catering article with a longer title here</h3>
            <em>Read More</em>
          </Link>
          <Link className="note" data-cat="Signature Dishes" href="/blog-post">
            <svg className="clip" viewBox="0 0 30 64" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 50V16a7 7 0 0 1 14 0v36a10 10 0 0 1-20 0V22" />
            </svg>
            <div className="note__img">
              <img src="/assets/img/blog-3.jpg" width="900" height="1000" alt="Blog card 3" loading="lazy" />
              <span className="tag">Signature Dishes</span>
            </div>
            <h3>Sample article about a signature dish</h3>
            <em>Read More</em>
          </Link>
          <Link className="note" data-cat="Local Scene" href="/blog-post">
            <svg className="clip" viewBox="0 0 30 64" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 50V16a7 7 0 0 1 14 0v36a10 10 0 0 1-20 0V22" />
            </svg>
            <div className="note__img">
              <img src="/assets/img/blog-4.jpg" width="900" height="1000" alt="Blog card 4" loading="lazy" />
              <span className="tag">Local Scene</span>
            </div>
            <h3>Sample article about your neighbourhood</h3>
            <em>Read More</em>
          </Link>
          <Link className="note" data-cat="Signature Dishes" href="/blog-post">
            <svg className="clip" viewBox="0 0 30 64" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 50V16a7 7 0 0 1 14 0v36a10 10 0 0 1-20 0V22" />
            </svg>
            <div className="note__img">
              <img src="/assets/img/blog-5.jpg" width="900" height="1000" alt="Blog card 5" loading="lazy" />
              <span className="tag">Signature Dishes</span>
            </div>
            <h3>Sample guide to ordering for two people</h3>
            <em>Read More</em>
          </Link>
          <Link className="note" data-cat="Origins & Culture" href="/blog-post">
            <svg className="clip" viewBox="0 0 30 64" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 50V16a7 7 0 0 1 14 0v36a10 10 0 0 1-20 0V22" />
            </svg>
            <div className="note__img">
              <img src="/assets/img/blog-6.jpg" width="900" height="1000" alt="Blog card 6" loading="lazy" />
              <span className="tag">Origins & Culture</span>
            </div>
            <h3>Sample article about food and culture</h3>
            <em>Read More</em>
          </Link>
          <Link className="note" data-cat="Franchise" href="/blog-post">
            <svg className="clip" viewBox="0 0 30 64" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 50V16a7 7 0 0 1 14 0v36a10 10 0 0 1-20 0V22" />
            </svg>
            <div className="note__img">
              <img src="/assets/img/blog-7.jpg" width="900" height="1000" alt="Blog card 7" loading="lazy" />
              <span className="tag">Franchise</span>
            </div>
            <h3>Sample article for franchise partners</h3>
            <em>Read More</em>
          </Link>
          <Link className="note" data-cat="Deals" href="/blog-post">
            <svg className="clip" viewBox="0 0 30 64" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 50V16a7 7 0 0 1 14 0v36a10 10 0 0 1-20 0V22" />
            </svg>
            <div className="note__img">
              <img src="/assets/img/blog-8.jpg" width="900" height="1000" alt="Blog card 8" loading="lazy" />
              <span className="tag">Deals</span>
            </div>
            <h3>Sample article about rewards and deals</h3>
            <em>Read More</em>
          </Link>
        </div>
        <div className="center" style={{ marginTop: "44px" }} data-reveal="up">
          <Link className="btn btn--wide" href="/blog">
            <span className="btn__t">Explore Our Blog</span>
            <svg
              className="btn__a"
              aria-hidden="true"
              width="18"
              height="12"
              viewBox="0 0 22 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M1 7h19M14 1l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </section>
      <section className="feed-sec" data-feed="">
        <div className="feed-stage">
          <div className="feed-col">
            <article className="post post-1">
              <header>
                <i />
                Wrapstreet
              </header>
              <div className="post__m">
                <video
                  poster="/assets/img/feed-1.jpg"
                  data-src="/assets/video/feed-1.mp4"
                  muted
                  loop
                  playsInline
                  aria-label="Social feed, post 1"
                />
              </div>
              <div className="post__a">
                <button className="heart" aria-label="Like">
                  <svg width="20" height="18" viewBox="0 0 20 18" fill="currentColor">
                    <path d="M10 17S1 12 1 5.5A4.5 4.5 0 0 1 10 3a4.5 4.5 0 0 1 9 2.5C19 12 10 17 10 17z" />
                  </svg>
                </button>
                <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M10 1c5 0 9 3 9 7s-4 7-9 7l-5 2 1-4c-3-1-5-3-5-5 0-4 4-7 9-7z" />
                </svg>
                <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 1l18 8-18 8 3-8zM4 9h15" />
                </svg>
              </div>
            </article>
            <article className="post post-2">
              <header>
                <i />
                Wrapstreet
              </header>
              <div className="post__m">
                <video
                  poster="/assets/img/feed-2.jpg"
                  data-src="/assets/video/feed-2.mp4"
                  muted
                  loop
                  playsInline
                  aria-label="Social feed, post 2"
                />
              </div>
              <div className="post__a">
                <button className="heart" aria-label="Like">
                  <svg width="20" height="18" viewBox="0 0 20 18" fill="currentColor">
                    <path d="M10 17S1 12 1 5.5A4.5 4.5 0 0 1 10 3a4.5 4.5 0 0 1 9 2.5C19 12 10 17 10 17z" />
                  </svg>
                </button>
                <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M10 1c5 0 9 3 9 7s-4 7-9 7l-5 2 1-4c-3-1-5-3-5-5 0-4 4-7 9-7z" />
                </svg>
                <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 1l18 8-18 8 3-8zM4 9h15" />
                </svg>
              </div>
            </article>
          </div>
          <div className="feed-mid center">
            <p className="hand follow">
              <svg
                className="curve"
                width="58"
                height="40"
                viewBox="0 0 58 40"
                fill="none"
                stroke="#f40033"
                strokeWidth="2"
              >
                <path d="M56 36C30 40 14 26 8 4M2 13l6-10 8 8" />
              </svg>
              Follow Us
            </p>
            <h2 className="title" data-reveal="up" style={{ "--i": "0" }}>
              Follow<small className="r">Our Kitchen</small>
            </h2>
            <a className="handle" href="#">
              <span className="box">▶</span>@yourhandle<span className="box thumb">👍</span>
            </a>
          </div>
          <div className="feed-col">
            <article className="post post-3">
              <header>
                <i />
                Wrapstreet
              </header>
              <div className="post__m">
                <video
                  poster="/assets/img/feed-3.jpg"
                  data-src="/assets/video/feed-3.mp4"
                  muted
                  loop
                  playsInline
                  aria-label="Social feed, post 3"
                />
              </div>
              <div className="post__a">
                <button className="heart" aria-label="Like">
                  <svg width="20" height="18" viewBox="0 0 20 18" fill="currentColor">
                    <path d="M10 17S1 12 1 5.5A4.5 4.5 0 0 1 10 3a4.5 4.5 0 0 1 9 2.5C19 12 10 17 10 17z" />
                  </svg>
                </button>
                <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M10 1c5 0 9 3 9 7s-4 7-9 7l-5 2 1-4c-3-1-5-3-5-5 0-4 4-7 9-7z" />
                </svg>
                <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 1l18 8-18 8 3-8zM4 9h15" />
                </svg>
              </div>
            </article>
            <article className="post post-4">
              <header>
                <i />
                Wrapstreet
              </header>
              <div className="post__m">
                <video
                  poster="/assets/img/feed-4.jpg"
                  data-src="/assets/video/feed-4.mp4"
                  muted
                  loop
                  playsInline
                  aria-label="Social feed, post 4"
                />
              </div>
              <div className="post__a">
                <button className="heart" aria-label="Like">
                  <svg width="20" height="18" viewBox="0 0 20 18" fill="currentColor">
                    <path d="M10 17S1 12 1 5.5A4.5 4.5 0 0 1 10 3a4.5 4.5 0 0 1 9 2.5C19 12 10 17 10 17z" />
                  </svg>
                </button>
                <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M10 1c5 0 9 3 9 7s-4 7-9 7l-5 2 1-4c-3-1-5-3-5-5 0-4 4-7 9-7z" />
                </svg>
                <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 1l18 8-18 8 3-8zM4 9h15" />
                </svg>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
