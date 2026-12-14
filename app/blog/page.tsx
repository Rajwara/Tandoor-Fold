import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
};

export default function BlogPage() {
  return (
    <>
      <section className="page-hero page-hero--plain" data-tilt="" style={{ minHeight: "360px" }}>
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
            The WRAPSTREET<small className="y">Blog</small>
          </h1>
          <p data-reveal="up" style={{ "--i": "1" }}>
            Add a line about your blog here.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="pills" data-filter-group="#blogGrid">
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
          <div className="blog-grid" id="blogGrid">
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
