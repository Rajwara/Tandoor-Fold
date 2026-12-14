import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gift Cards",
};

export default function GiftCardsPage() {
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
            Gift<small className="y">Cards</small>
          </h1>
          <p data-reveal="up" style={{ "--i": "1" }}>
            Add a line about your gift cards.
          </p>
        </div>
      </section>{" "}
      <section className="section" data-tilt="">
        <div className="wrap two">
          <div className="gift" data-reveal="zoom" style={{ "--i": "0" }}>
            <b>WRAPSTREET</b>
            <span>Gift Card • $00</span>
          </div>
          <div data-reveal="right" style={{ "--i": "0" }}>
            <h2 className="title">
              Easy to Give<small className="y">Easy to Enjoy</small>
            </h2>
            <p style={{ margin: "14px 0 22px" }}>
              Explain where gift cards can be bought and used, and add your purchase link.
            </p>
            <Link className="btn" href="/contact">
              <span className="btn__t">Buy a Gift Card</span>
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
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap two">
          <div data-reveal="left" style={{ "--i": "0" }}>
            <h2 className="title">
              Every Meal<small className="y">Every Reason</small>
            </h2>
            <p style={{ marginTop: "14px" }}>Describe the occasions a gift card suits.</p>
          </div>
          <div className="photo" style={{ height: "380px" }} data-reveal="right">
            <img
              src="/assets/img/gift-hero.jpg"
              width="1200"
              height="900"
              alt="Every Meal, Every Reason"
              loading="lazy"
            />
          </div>
        </div>
      </section>{" "}
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="cards">
            <article className="card" data-reveal="up" style={{ "--i": "0" }}>
              <div className="pic">
                <img
                  src="/assets/img/gift-occasion-1.jpg"
                  width="800"
                  height="1000"
                  alt="Occasions, card 1"
                  loading="lazy"
                />
              </div>
              <h3>Birthdays</h3>
              <p>Add a short line.</p>
            </article>
            <article className="card" data-reveal="up" style={{ "--i": "1" }}>
              <div className="pic">
                <img
                  src="/assets/img/gift-occasion-2.jpg"
                  width="800"
                  height="1000"
                  alt="Occasions, card 2"
                  loading="lazy"
                />
              </div>
              <h3>Thank-Yous</h3>
              <p>Add a short line.</p>
            </article>
            <article className="card" data-reveal="up" style={{ "--i": "2" }}>
              <div className="pic">
                <img
                  src="/assets/img/gift-occasion-3.jpg"
                  width="800"
                  height="1000"
                  alt="Occasions, card 3"
                  loading="lazy"
                />
              </div>
              <h3>Holidays</h3>
              <p>Add a short line.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap" style={{ maxWidth: "1000px" }}>
          <h2 className="title center" data-reveal="up" style={{ "--i": "0" }}>
            Gift Card FAQs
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
