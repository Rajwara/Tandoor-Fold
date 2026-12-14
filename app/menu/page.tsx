import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu",
};

export default function MenuPage() {
  return (
    <>
      <section className="page-hero menu-hero">
        <div className="watermark" aria-hidden="true">
          WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET
          WRAPSTREET WRAPSTREET WRAPSTREET WRAPSTREET{" "}
        </div>
        <div className="rail">
          <div className="m-slide">
            <img
              src="/assets/img/menu-cat-best.jpg"
              width="1120"
              height="640"
              alt="Top carousel, Best Sellers"
              loading="lazy"
            />
            <b>Best Sellers</b>
          </div>
          <div className="m-slide">
            <img
              src="/assets/img/menu-cat-sandwiches.jpg"
              width="1120"
              height="640"
              alt="Top carousel, Sandwiches"
              loading="lazy"
            />
            <b>Sandwiches</b>
          </div>
          <div className="m-slide">
            <img
              src="/assets/img/menu-cat-bowls.jpg"
              width="1120"
              height="640"
              alt="Top carousel, Bowls"
              loading="lazy"
            />
            <b>Bowls</b>
          </div>
          <div className="m-slide">
            <img
              src="/assets/img/menu-cat-platters.jpg"
              width="1120"
              height="640"
              alt="Top carousel, Family Platters"
              loading="lazy"
            />
            <b>Family Platters</b>
          </div>
          <div className="m-slide">
            <img
              src="/assets/img/menu-cat-combos.jpg"
              width="1120"
              height="640"
              alt="Top carousel, Combos"
              loading="lazy"
            />
            <b>Combos</b>
          </div>
          <div className="m-slide">
            <img
              src="/assets/img/menu-cat-veggie.jpg"
              width="1120"
              height="640"
              alt="Top carousel, Veggie Menu"
              loading="lazy"
            />
            <b>Veggie Menu</b>
          </div>
          <div className="m-slide">
            <img
              src="/assets/img/menu-cat-kids.jpg"
              width="1120"
              height="640"
              alt="Top carousel, Kids Menu"
              loading="lazy"
            />
            <b>Kids Menu</b>
          </div>
          <div className="m-slide">
            <img
              src="/assets/img/menu-cat-sides.jpg"
              width="1120"
              height="640"
              alt="Top carousel, Sides and Salads"
              loading="lazy"
            />
            <b>Sides and Salads</b>
          </div>
          <div className="m-slide">
            <img
              src="/assets/img/menu-cat-sauces.jpg"
              width="1120"
              height="640"
              alt="Top carousel, Sauces"
              loading="lazy"
            />
            <b>Sauces</b>
          </div>
        </div>
      </section>{" "}
      <section className="section" style={{ paddingTop: "28px" }}>
        <div className="wrap">
          <div className="tabs" data-filter-group="#menuCards">
            <button className="tab on" data-filter="best">
              <img src="/assets/img/menu-icon-best.png" width="200" height="200" alt="" loading="lazy" />
              Best Sellers
            </button>
            <button className="tab" data-filter="sandwiches">
              <img src="/assets/img/menu-icon-sandwiches.png" width="200" height="200" alt="" loading="lazy" />
              Sandwiches
            </button>
            <button className="tab" data-filter="bowls">
              <img src="/assets/img/menu-icon-bowls.png" width="200" height="200" alt="" loading="lazy" />
              Bowls
            </button>
            <button className="tab" data-filter="platters">
              <img src="/assets/img/menu-icon-platters.png" width="200" height="200" alt="" loading="lazy" />
              Family Platters
            </button>
            <button className="tab" data-filter="combos">
              <img src="/assets/img/menu-icon-combos.png" width="200" height="200" alt="" loading="lazy" />
              Combos
            </button>
            <button className="tab" data-filter="veggie">
              <img src="/assets/img/menu-icon-veggie.png" width="200" height="200" alt="" loading="lazy" />
              Veggie Menu
            </button>
            <button className="tab" data-filter="kids">
              <img src="/assets/img/menu-icon-kids.png" width="200" height="200" alt="" loading="lazy" />
              Kids Menu
            </button>
            <button className="tab" data-filter="sides">
              <img src="/assets/img/menu-icon-sides.png" width="200" height="200" alt="" loading="lazy" />
              Sides and Salads
            </button>
            <button className="tab" data-filter="sauces">
              <img src="/assets/img/menu-icon-sauces.png" width="200" height="200" alt="" loading="lazy" />
              Sauces
            </button>
          </div>
          <h1 className="title center" style={{ marginTop: "56px" }} data-reveal="up">
            Our Menu
          </h1>
          <div className="cards" id="menuCards">
            <article className="card" data-cat="best">
              <div className="pic">
                <img
                  src="/assets/img/menu-best-1.jpg"
                  width="800"
                  height="600"
                  alt="Best Sellers, item 1"
                  loading="lazy"
                />
              </div>
              <h3>Signature Mixed Shawarma Sandwich</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="best">
              <div className="pic">
                <img
                  src="/assets/img/menu-best-2.jpg"
                  width="800"
                  height="600"
                  alt="Best Sellers, item 2"
                  loading="lazy"
                />
              </div>
              <h3>Garlic Chicken Wrap</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="best">
              <div className="pic">
                <img
                  src="/assets/img/menu-best-3.jpg"
                  width="800"
                  height="600"
                  alt="Best Sellers, item 3"
                  loading="lazy"
                />
              </div>
              <h3>Beef Shawarma Rice Bowl</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="best">
              <div className="pic">
                <img
                  src="/assets/img/menu-best-4.jpg"
                  width="800"
                  height="600"
                  alt="Best Sellers, item 4"
                  loading="lazy"
                />
              </div>
              <h3>Shawarma Loaded Fries</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="sandwiches" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-sandwiches-1.jpg"
                  width="800"
                  height="600"
                  alt="Sandwiches, item 1"
                  loading="lazy"
                />
              </div>
              <h3>Chicken Pita Sandwich</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="sandwiches" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-sandwiches-2.jpg"
                  width="800"
                  height="600"
                  alt="Sandwiches, item 2"
                  loading="lazy"
                />
              </div>
              <h3>Beef Saj Wrap</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="sandwiches" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-sandwiches-3.jpg"
                  width="800"
                  height="600"
                  alt="Sandwiches, item 3"
                  loading="lazy"
                />
              </div>
              <h3>Toasted Sourdough Shawarma</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="sandwiches" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-sandwiches-4.jpg"
                  width="800"
                  height="600"
                  alt="Sandwiches, item 4"
                  loading="lazy"
                />
              </div>
              <h3>Falafel Pita</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="bowls" hidden>
              <div className="pic">
                <img src="/assets/img/menu-bowls-1.jpg" width="800" height="600" alt="Bowls, item 1" loading="lazy" />
              </div>
              <h3>Chicken Rice Bowl</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="bowls" hidden>
              <div className="pic">
                <img src="/assets/img/menu-bowls-2.jpg" width="800" height="600" alt="Bowls, item 2" loading="lazy" />
              </div>
              <h3>Beef Rice Bowl</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="bowls" hidden>
              <div className="pic">
                <img src="/assets/img/menu-bowls-3.jpg" width="800" height="600" alt="Bowls, item 3" loading="lazy" />
              </div>
              <h3>Mixed Grill Bowl</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="bowls" hidden>
              <div className="pic">
                <img src="/assets/img/menu-bowls-4.jpg" width="800" height="600" alt="Bowls, item 4" loading="lazy" />
              </div>
              <h3>Falafel Grain Bowl</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="platters" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-platters-1.jpg"
                  width="800"
                  height="600"
                  alt="Family Platters, item 1"
                  loading="lazy"
                />
              </div>
              <h3>Octagonal Platter Of Rolled Wraps</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="platters" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-platters-2.jpg"
                  width="800"
                  height="600"
                  alt="Family Platters, item 2"
                  loading="lazy"
                />
              </div>
              <h3>Mixed Grill Platter For Four</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="platters" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-platters-3.jpg"
                  width="800"
                  height="600"
                  alt="Family Platters, item 3"
                  loading="lazy"
                />
              </div>
              <h3>Sandwich Sharing Platter</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="platters" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-platters-4.jpg"
                  width="800"
                  height="600"
                  alt="Family Platters, item 4"
                  loading="lazy"
                />
              </div>
              <h3>Mezze Sharing Platter</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="combos" hidden>
              <div className="pic">
                <img src="/assets/img/menu-combos-1.jpg" width="800" height="600" alt="Combos, item 1" loading="lazy" />
              </div>
              <h3>Wrap, Fries And Drink Combo</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="combos" hidden>
              <div className="pic">
                <img src="/assets/img/menu-combos-2.jpg" width="800" height="600" alt="Combos, item 2" loading="lazy" />
              </div>
              <h3>Bowl And Salad Combo</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="combos" hidden>
              <div className="pic">
                <img src="/assets/img/menu-combos-3.jpg" width="800" height="600" alt="Combos, item 3" loading="lazy" />
              </div>
              <h3>Two Wraps And Fries Combo</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="combos" hidden>
              <div className="pic">
                <img src="/assets/img/menu-combos-4.jpg" width="800" height="600" alt="Combos, item 4" loading="lazy" />
              </div>
              <h3>Fried Chicken Wrap Combo</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="veggie" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-veggie-1.jpg"
                  width="800"
                  height="600"
                  alt="Veggie Menu, item 1"
                  loading="lazy"
                />
              </div>
              <h3>Falafel Wrap</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="veggie" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-veggie-2.jpg"
                  width="800"
                  height="600"
                  alt="Veggie Menu, item 2"
                  loading="lazy"
                />
              </div>
              <h3>Halloumi And Salad Bowl</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="veggie" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-veggie-3.jpg"
                  width="800"
                  height="600"
                  alt="Veggie Menu, item 3"
                  loading="lazy"
                />
              </div>
              <h3>Grilled Vegetable Pita</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="veggie" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-veggie-4.jpg"
                  width="800"
                  height="600"
                  alt="Veggie Menu, item 4"
                  loading="lazy"
                />
              </div>
              <h3>Hummus Plate With Warm Bread</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="kids" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-kids-1.jpg"
                  width="800"
                  height="600"
                  alt="Kids Menu, item 1"
                  loading="lazy"
                />
              </div>
              <h3>Small Chicken Wrap With Fries</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="kids" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-kids-2.jpg"
                  width="800"
                  height="600"
                  alt="Kids Menu, item 2"
                  loading="lazy"
                />
              </div>
              <h3>Mini Cheese Pita</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="kids" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-kids-3.jpg"
                  width="800"
                  height="600"
                  alt="Kids Menu, item 3"
                  loading="lazy"
                />
              </div>
              <h3>Chicken Tenders With Fries</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="kids" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-kids-4.jpg"
                  width="800"
                  height="600"
                  alt="Kids Menu, item 4"
                  loading="lazy"
                />
              </div>
              <h3>Small Rice Bowl</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="sides" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-sides-1.jpg"
                  width="800"
                  height="600"
                  alt="Sides and Salads, item 1"
                  loading="lazy"
                />
              </div>
              <h3>Crispy Garlic Potatoes</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="sides" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-sides-2.jpg"
                  width="800"
                  height="600"
                  alt="Sides and Salads, item 2"
                  loading="lazy"
                />
              </div>
              <h3>Fattoush Salad</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="sides" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-sides-3.jpg"
                  width="800"
                  height="600"
                  alt="Sides and Salads, item 3"
                  loading="lazy"
                />
              </div>
              <h3>Tabbouleh Salad</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="sides" hidden>
              <div className="pic">
                <img
                  src="/assets/img/menu-sides-4.jpg"
                  width="800"
                  height="600"
                  alt="Sides and Salads, item 4"
                  loading="lazy"
                />
              </div>
              <h3>Beet And Yogurt Salad</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="sauces" hidden>
              <div className="pic">
                <img src="/assets/img/menu-sauces-1.jpg" width="800" height="600" alt="Sauces, item 1" loading="lazy" />
              </div>
              <h3>Pot Of White Garlic Sauce</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="sauces" hidden>
              <div className="pic">
                <img src="/assets/img/menu-sauces-2.jpg" width="800" height="600" alt="Sauces, item 2" loading="lazy" />
              </div>
              <h3>Pot Of Spicy Orange Sauce</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="sauces" hidden>
              <div className="pic">
                <img src="/assets/img/menu-sauces-3.jpg" width="800" height="600" alt="Sauces, item 3" loading="lazy" />
              </div>
              <h3>Pot Of Tahini</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
            <article className="card" data-cat="sauces" hidden>
              <div className="pic">
                <img src="/assets/img/menu-sauces-4.jpg" width="800" height="600" alt="Sauces, item 4" loading="lazy" />
              </div>
              <h3>Pot Of Herb Chilli Sauce</h3>
              <p>Add a short description of this dish.</p>
              <a className="btn" href="#">
                <span className="btn__t">Start Order</span>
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
              </a>
            </article>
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
