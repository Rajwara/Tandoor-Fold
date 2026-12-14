import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Locations",
};

export default function LocationsPage() {
  return (
    <>
      <section className="page-hero" data-tilt="">
        <div className="watermark" aria-hidden="true">
          WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET
          WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET{" "}
        </div>
        <svg
          className="sparkle"
          width="34"
          height="34"
          viewBox="0 0 34 34"
          fill="#fff"
          stroke="#f40033"
          strokeWidth="1.5"
        >
          <path d="M17 1c2 10 6 14 16 16-10 2-14 6-16 16-2-10-6-14-16-16 10-2 14-6 16-16z" />
        </svg>
        <div>
          <h1 className="title" data-reveal="up">
            WRAPSTREET<small className="y">Locations</small>
          </h1>
          <p data-reveal="up" style={{ "--i": "1" }}>
            Add a welcome line for your locations.
          </p>
        </div>
      </section>{" "}
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="locator" data-reveal="up" style={{ "--i": "0" }}>
            <div>
              <label className="nav-search" style={{ margin: "12px", width: "auto", borderColor: "var(--red)" }}>
                <input
                  id="loc-search"
                  type="search"
                  placeholder="Search by address or postal code"
                  aria-label="Search locations"
                />
              </label>
              <div className="loc-list">
                <button className="loc-item on">
                  <h3>Location One</h3>
                  <p>
                    100 Sample Street, Your City, 00000
                    <br />
                    +1 555-0100
                  </p>
                  <span className="badge-open">
                    <i />
                    Open hours here
                  </span>
                </button>
                <button className="loc-item">
                  <h3>Location Two</h3>
                  <p>
                    111 Sample Street, Your City, 00000
                    <br />
                    +1 555-0101
                  </p>
                  <span className="badge-open">
                    <i />
                    Open hours here
                  </span>
                </button>
                <button className="loc-item">
                  <h3>Location Three</h3>
                  <p>
                    122 Sample Street, Your City, 00000
                    <br />
                    +1 555-0102
                  </p>
                  <span className="badge-open">
                    <i />
                    Open hours here
                  </span>
                </button>
                <button className="loc-item">
                  <h3>Location Four</h3>
                  <p>
                    133 Sample Street, Your City, 00000
                    <br />
                    +1 555-0103
                  </p>
                  <span className="badge-open">
                    <i />
                    Open hours here
                  </span>
                </button>
                <button className="loc-item">
                  <h3>Location Five</h3>
                  <p>
                    144 Sample Street, Your City, 00000
                    <br />
                    +1 555-0104
                  </p>
                  <span className="badge-open">
                    <i />
                    Open hours here
                  </span>
                </button>
                <button className="loc-item">
                  <h3>Location Six</h3>
                  <p>
                    155 Sample Street, Your City, 00000
                    <br />
                    +1 555-0105
                  </p>
                  <span className="badge-open">
                    <i />
                    Open hours here
                  </span>
                </button>
                <button className="loc-item">
                  <h3>Location Seven</h3>
                  <p>
                    166 Sample Street, Your City, 00000
                    <br />
                    +1 555-0106
                  </p>
                  <span className="badge-open">
                    <i />
                    Open hours here
                  </span>
                </button>
                <button className="loc-item">
                  <h3>Location Eight</h3>
                  <p>
                    177 Sample Street, Your City, 00000
                    <br />
                    +1 555-0107
                  </p>
                  <span className="badge-open">
                    <i />
                    Open hours here
                  </span>
                </button>
                <button className="loc-item">
                  <h3>Location Nine</h3>
                  <p>
                    188 Sample Street, Your City, 00000
                    <br />
                    +1 555-0108
                  </p>
                  <span className="badge-open">
                    <i />
                    Open hours here
                  </span>
                </button>
              </div>
            </div>
            <div className="map" role="img" aria-label="Map placeholder">
              <span className="map-pin on" style={{ left: "20%", top: "30%" }}>
                <svg width="28" height="40" viewBox="0 0 30 42" fill="#fff" stroke="currentColor" strokeWidth="2">
                  <path d="M15 1C7 1 1 7 1 15c0 11 14 26 14 26s14-15 14-26C29 7 23 1 15 1z" />
                  <circle cx="15" cy="15" r="5" />
                </svg>
              </span>
              <span className="map-pin" style={{ left: "35%", top: "55%" }}>
                <svg width="28" height="40" viewBox="0 0 30 42" fill="#fff" stroke="currentColor" strokeWidth="2">
                  <path d="M15 1C7 1 1 7 1 15c0 11 14 26 14 26s14-15 14-26C29 7 23 1 15 1z" />
                  <circle cx="15" cy="15" r="5" />
                </svg>
              </span>
              <span className="map-pin" style={{ left: "48%", top: "25%" }}>
                <svg width="28" height="40" viewBox="0 0 30 42" fill="#fff" stroke="currentColor" strokeWidth="2">
                  <path d="M15 1C7 1 1 7 1 15c0 11 14 26 14 26s14-15 14-26C29 7 23 1 15 1z" />
                  <circle cx="15" cy="15" r="5" />
                </svg>
              </span>
              <span className="map-pin" style={{ left: "60%", top: "42%" }}>
                <svg width="28" height="40" viewBox="0 0 30 42" fill="#fff" stroke="currentColor" strokeWidth="2">
                  <path d="M15 1C7 1 1 7 1 15c0 11 14 26 14 26s14-15 14-26C29 7 23 1 15 1z" />
                  <circle cx="15" cy="15" r="5" />
                </svg>
              </span>
              <span className="map-pin" style={{ left: "72%", top: "62%" }}>
                <svg width="28" height="40" viewBox="0 0 30 42" fill="#fff" stroke="currentColor" strokeWidth="2">
                  <path d="M15 1C7 1 1 7 1 15c0 11 14 26 14 26s14-15 14-26C29 7 23 1 15 1z" />
                  <circle cx="15" cy="15" r="5" />
                </svg>
              </span>
              <span className="map-pin" style={{ left: "82%", top: "30%" }}>
                <svg width="28" height="40" viewBox="0 0 30 42" fill="#fff" stroke="currentColor" strokeWidth="2">
                  <path d="M15 1C7 1 1 7 1 15c0 11 14 26 14 26s14-15 14-26C29 7 23 1 15 1z" />
                  <circle cx="15" cy="15" r="5" />
                </svg>
              </span>
              <span className="map-pin" style={{ left: "28%", top: "75%" }}>
                <svg width="28" height="40" viewBox="0 0 30 42" fill="#fff" stroke="currentColor" strokeWidth="2">
                  <path d="M15 1C7 1 1 7 1 15c0 11 14 26 14 26s14-15 14-26C29 7 23 1 15 1z" />
                  <circle cx="15" cy="15" r="5" />
                </svg>
              </span>
              <span className="map-pin" style={{ left: "55%", top: "72%" }}>
                <svg width="28" height="40" viewBox="0 0 30 42" fill="#fff" stroke="currentColor" strokeWidth="2">
                  <path d="M15 1C7 1 1 7 1 15c0 11 14 26 14 26s14-15 14-26C29 7 23 1 15 1z" />
                  <circle cx="15" cy="15" r="5" />
                </svg>
              </span>
              <span className="map-pin" style={{ left: "88%", top: "70%" }}>
                <svg width="28" height="40" viewBox="0 0 30 42" fill="#fff" stroke="currentColor" strokeWidth="2">
                  <path d="M15 1C7 1 1 7 1 15c0 11 14 26 14 26s14-15 14-26C29 7 23 1 15 1z" />
                  <circle cx="15" cy="15" r="5" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="section" data-tilt="">
        <div className="wrap rg">
          <div className="rg-card" data-reveal="left" style={{ "--i": "0" }}>
            <div className="photo">
              <img
                src="/assets/img/rewards-card.jpg"
                width="1200"
                height="800"
                alt="Rewards and gift block, rewards photo"
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="title">Rewards</h2>
              <p>Add a line about your rewards programme.</p>
              <Link className="btn" href="/rewards">
                <span className="btn__t">Learn More</span>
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
          <div className="rg-card" data-reveal="right" style={{ "--i": "0" }}>
            <div className="photo">
              <img
                src="/assets/img/gift-card.jpg"
                width="1200"
                height="800"
                alt="Rewards and gift block, gift photo"
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="title">
                Gift<small className="y">Cards</small>
              </h2>
              <p>Add a line about gift cards.</p>
              <Link className="btn" href="/gift-cards">
                <span className="btn__t">Learn More</span>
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
