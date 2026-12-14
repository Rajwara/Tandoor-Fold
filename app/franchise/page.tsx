import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Franchise",
};

export default function FranchisePage() {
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
            Franchise<small className="y">With Us</small>
          </h1>
          <p data-reveal="up" style={{ "--i": "1" }}>
            Add your opening pitch to prospective partners here.
          </p>
        </div>
      </section>{" "}
      <section className="section" data-tilt="">
        <div className="wrap two">
          <div className="photo" style={{ height: "380px" }} data-reveal="left">
            <img
              src="/assets/img/franchise-brand.jpg"
              width="1400"
              height="1000"
              alt="A Brand People Crave"
              loading="lazy"
            />
          </div>
          <div data-reveal="right" style={{ "--i": "0" }}>
            <h2 className="title">
              A Brand<small className="y">People Crave</small>
            </h2>
            <p style={{ marginTop: "14px" }}>Add your brand story for partners.</p>
          </div>
        </div>
      </section>{" "}
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <h2 className="title center" data-reveal="up" style={{ "--i": "0" }}>
            Why WRAPSTREET?
          </h2>
          <div className="steps">
            <div className="feature" data-reveal="up" style={{ "--i": "0" }}>
              <b>Market Demand</b>Explain this point in one or two sentences.
            </div>
            <div className="feature" data-reveal="up" style={{ "--i": "1" }}>
              <b>Customer Base</b>Explain this point in one or two sentences.
            </div>
            <div className="feature" data-reveal="up" style={{ "--i": "2" }}>
              <b>A Menu That Sells</b>Explain this point in one or two sentences.
            </div>
            <div className="feature" data-reveal="up" style={{ "--i": "0" }}>
              <b>Revenue Streams</b>Explain this point in one or two sentences.
            </div>
            <div className="feature" data-reveal="up" style={{ "--i": "1" }}>
              <b>Consistency</b>Explain this point in one or two sentences.
            </div>
            <div className="feature" data-reveal="up" style={{ "--i": "2" }}>
              <b>Built-In Systems</b>Explain this point in one or two sentences.
            </div>
          </div>
        </div>
      </section>{" "}
      <section className="yellow" data-tilt="">
        <div className="wrap">
          <h2 className="title center" data-reveal="up" style={{ "--i": "0" }}>
            Here's How<small className="w">We Help</small>
          </h2>
          <div className="cards">
            <article className="card" data-reveal="up" style={{ "--i": "0" }}>
              <div className="pic">
                <img
                  src="/assets/img/franchise-help-1.jpg"
                  width="800"
                  height="600"
                  alt="How We Help, card 1"
                  loading="lazy"
                />
              </div>
              <h3>Training</h3>
              <p>Describe your training.</p>
            </article>
            <article className="card" data-reveal="up" style={{ "--i": "1" }}>
              <div className="pic">
                <img
                  src="/assets/img/franchise-help-2.jpg"
                  width="800"
                  height="600"
                  alt="How We Help, card 2"
                  loading="lazy"
                />
              </div>
              <h3>Site Selection</h3>
              <p>Describe your site support.</p>
            </article>
            <article className="card" data-reveal="up" style={{ "--i": "2" }}>
              <div className="pic">
                <img
                  src="/assets/img/franchise-help-3.jpg"
                  width="800"
                  height="600"
                  alt="How We Help, card 3"
                  loading="lazy"
                />
              </div>
              <h3>Marketing</h3>
              <p>Describe your marketing support.</p>
            </article>
          </div>
        </div>
      </section>{" "}
      <section className="section">
        <div className="wrap">
          <h2 className="title center" data-reveal="up" style={{ "--i": "0" }}>
            What's Next?
          </h2>
          <div className="steps">
            <div className="feature" data-reveal="up" style={{ "--i": "0" }}>
              <b>1. Apply</b>Describe this step in one or two sentences.
            </div>
            <div className="feature" data-reveal="up" style={{ "--i": "1" }}>
              <b>2. Meet Us</b>Describe this step in one or two sentences.
            </div>
            <div className="feature" data-reveal="up" style={{ "--i": "2" }}>
              <b>3. Open</b>Describe this step in one or two sentences.
            </div>
          </div>
        </div>
      </section>{" "}
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <h2 className="title center" style={{ marginBottom: "30px" }} data-reveal="up">
            Apply
          </h2>
          <form className="form" data-demo="">
            <label>
              Full name
              <input type="text" required />
            </label>
            <label>
              Email
              <input type="email" required />
            </label>
            <label>
              Phone
              <input type="tel" required />
            </label>
            <label>
              Preferred city
              <input type="text" required />
            </label>
            <label className="full">
              Tell us about yourself
              <textarea rows={5} required />
            </label>
            <div className="full">
              <button className="btn">
                <span className="btn__t">Send Application</span>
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
              </button>
            </div>
            <p className="form-ok" role="status" />
          </form>
        </div>
      </section>
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap" style={{ maxWidth: "1000px" }}>
          <h2 className="title center" data-reveal="up" style={{ "--i": "0" }}>
            Franchise FAQs
          </h2>
          <div className="faq-list">
            <div className="faq open">
              <button aria-expanded="true">
                <span>Sample question 1?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq">
              <button aria-expanded="false">
                <span>Sample question 2?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq">
              <button aria-expanded="false">
                <span>Sample question 3?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq">
              <button aria-expanded="false">
                <span>Sample question 4?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer here. Keep it to two or three short sentences.</p>
              </div>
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
