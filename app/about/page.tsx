import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero page-hero--img">
        <img src="/assets/img/about-hero.jpg" width="2880" height="1500" alt="Page hero" loading="lazy" />
        <h1 className="title">
          Our<small className="y">Story</small>
        </h1>
      </section>{" "}
      <section className="section" data-tilt="">
        <div className="wrap">
          <h2 className="title center" data-reveal="up" style={{ "--i": "0" }}>
            What We<small className="y">Stand For</small>
          </h2>
          <p className="lead center" style={{ margin: "16px auto 0" }} data-reveal="up">
            Add a short statement about your ingredients and how you cook.
          </p>
          <div className="cards">
            <article className="card" data-reveal="up" style={{ "--i": "0" }}>
              <div className="pic">
                <img src="/assets/img/about-pillar-1.jpg" width="800" height="600" alt="Values card 1" loading="lazy" />
              </div>
              <h3>1. Roots</h3>
              <p>Where your recipes come from.</p>
            </article>
            <article className="card" data-reveal="up" style={{ "--i": "1" }}>
              <div className="pic">
                <img src="/assets/img/about-pillar-2.jpg" width="800" height="600" alt="Values card 2" loading="lazy" />
              </div>
              <h3>2. People</h3>
              <p>The team behind the food.</p>
            </article>
            <article className="card" data-reveal="up" style={{ "--i": "2" }}>
              <div className="pic">
                <img src="/assets/img/about-pillar-3.jpg" width="800" height="600" alt="Values card 3" loading="lazy" />
              </div>
              <h3>3. Together</h3>
              <p>How you bring the community in.</p>
            </article>
            <article className="card" data-reveal="up" style={{ "--i": "0" }}>
              <div className="pic">
                <img src="/assets/img/about-pillar-4.jpg" width="800" height="600" alt="Values card 4" loading="lazy" />
              </div>
              <h3>4. Evolving</h3>
              <p>What you are trying next.</p>
            </article>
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
