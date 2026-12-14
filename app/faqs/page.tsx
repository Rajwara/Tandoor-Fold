import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs",
};

export default function FaqsPage() {
  return (
    <>
      <section className="page-hero page-hero--plain" data-tilt="">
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
            Frequently<small style={{ fontSize: "1.2em" }}>Asked</small>
            <small className="y">Questions</small>
          </h1>
          <p data-reveal="up" style={{ "--i": "1" }}>
            Got a question? Add a short welcome line here.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap" style={{ maxWidth: "1000px" }}>
          <div className="faq-cats" data-filter-group="#faqList">
            <button className="faq-cat on" data-filter="About Us">
              About Us
            </button>
            <button className="faq-cat" data-filter="Catering & Group Orders">
              Catering & Group Orders
            </button>
            <button className="faq-cat" data-filter="Partnership & Franchise">
              Partnership & Franchise
            </button>
            <button className="faq-cat" data-filter="Gift Cards">
              Gift Cards
            </button>
            <button className="faq-cat" data-filter="Ordering & Delivery">
              Ordering & Delivery
            </button>
          </div>
          <div className="faq-list" id="faqList">
            <div className="faq open" data-cat="About Us">
              <button aria-expanded="true">
                <span>Sample question 1 about about us?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="About Us">
              <button aria-expanded="false">
                <span>Sample question 2 about about us?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="About Us">
              <button aria-expanded="false">
                <span>Sample question 3 about about us?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="About Us">
              <button aria-expanded="false">
                <span>Sample question 4 about about us?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Catering & Group Orders" hidden>
              <button aria-expanded="false">
                <span>Sample question 1 about catering & group orders?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Catering & Group Orders" hidden>
              <button aria-expanded="false">
                <span>Sample question 2 about catering & group orders?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Catering & Group Orders" hidden>
              <button aria-expanded="false">
                <span>Sample question 3 about catering & group orders?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Catering & Group Orders" hidden>
              <button aria-expanded="false">
                <span>Sample question 4 about catering & group orders?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Partnership & Franchise" hidden>
              <button aria-expanded="false">
                <span>Sample question 1 about partnership & franchise?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Partnership & Franchise" hidden>
              <button aria-expanded="false">
                <span>Sample question 2 about partnership & franchise?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Partnership & Franchise" hidden>
              <button aria-expanded="false">
                <span>Sample question 3 about partnership & franchise?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Partnership & Franchise" hidden>
              <button aria-expanded="false">
                <span>Sample question 4 about partnership & franchise?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Gift Cards" hidden>
              <button aria-expanded="false">
                <span>Sample question 1 about gift cards?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Gift Cards" hidden>
              <button aria-expanded="false">
                <span>Sample question 2 about gift cards?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Gift Cards" hidden>
              <button aria-expanded="false">
                <span>Sample question 3 about gift cards?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Gift Cards" hidden>
              <button aria-expanded="false">
                <span>Sample question 4 about gift cards?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Ordering & Delivery" hidden>
              <button aria-expanded="false">
                <span>Sample question 1 about ordering & delivery?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Ordering & Delivery" hidden>
              <button aria-expanded="false">
                <span>Sample question 2 about ordering & delivery?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Ordering & Delivery" hidden>
              <button aria-expanded="false">
                <span>Sample question 3 about ordering & delivery?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
              </div>
            </div>
            <div className="faq" data-cat="Ordering & Delivery" hidden>
              <button aria-expanded="false">
                <span>Sample question 4 about ordering & delivery?</span>
                <i>+</i>
              </button>
              <div className="faq__a">
                <p>Add the answer to this question here. Keep it to two or three short sentences.</p>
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
