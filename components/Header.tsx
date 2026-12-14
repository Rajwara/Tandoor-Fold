"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const navClass = (base: string, href: string) => (pathname === href ? base + " current" : base);
  return (
    <header className="site-header">
      {" "}
      <div className="header-bar">
        {" "}
        <button className="menu-toggle" aria-expanded="false" aria-label="Toggle menu">
          <i>
            <svg width="16" height="16" viewBox="0 0 16 16" stroke="#fff" strokeWidth="2">
              <path d="M8 1v14M1 8h14" />
            </svg>
          </i>
          <span>Menu</span>
        </button>{" "}
        <Link className="logo" href="/">
          WRAPSTREET
        </Link>{" "}
        <div className="header-right">
          <div className="lang">
            <button className="on">EN</button>
            <button>FR</button>
          </div>
          <Link className="btn" href="/menu">
            <span className="btn__t">Order Now</span>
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
      </div>{" "}
      <nav className="nav-panel" aria-label="Main">
        {" "}
        <div className="nav-left">
          {" "}
          <div className="nav-card">
            <ul>
              <li>
                <Link className={navClass("nav-link", "/menu")} data-panel="p-menu" href="/menu">
                  Our Menu
                  <svg
                    className="na"
                    width="16"
                    height="10"
                    viewBox="0 0 22 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 7h19M14 1l6 6-6 6" />
                  </svg>
                </Link>
              </li>
              <li>
                <Link className={navClass("nav-link", "/locations")} data-panel="p-loc" href="/locations">
                  Locations
                  <svg
                    className="na"
                    width="16"
                    height="10"
                    viewBox="0 0 22 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 7h19M14 1l6 6-6 6" />
                  </svg>
                </Link>
              </li>
              <li>
                <Link className={navClass("nav-link", "/franchise")} data-panel="p-fr" href="/franchise">
                  Franchise
                  <svg
                    className="na"
                    width="16"
                    height="10"
                    viewBox="0 0 22 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 7h19M14 1l6 6-6 6" />
                  </svg>
                </Link>
              </li>
              <li>
                <Link className={navClass("nav-link", "/catering")} data-panel="p-cat" href="/catering">
                  Catering / Corporate
                  <svg
                    className="na"
                    width="16"
                    height="10"
                    viewBox="0 0 22 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 7h19M14 1l6 6-6 6" />
                  </svg>
                </Link>
              </li>
              <li>
                <Link className={navClass("nav-link", "/rewards")} data-panel="p-rew" href="/rewards">
                  Rewards
                  <svg
                    className="na"
                    width="16"
                    height="10"
                    viewBox="0 0 22 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 7h19M14 1l6 6-6 6" />
                  </svg>
                </Link>
              </li>
              <li>
                <Link className={navClass("nav-link", "/about")} data-panel="p-dis" href="/about">
                  Discover
                  <svg
                    className="na"
                    width="16"
                    height="10"
                    viewBox="0 0 22 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 7h19M14 1l6 6-6 6" />
                  </svg>
                </Link>
              </li>
            </ul>
          </div>{" "}
          <div className="nav-card">
            {" "}
            <label className="nav-search">
              <input type="search" placeholder="Looking for something?" aria-label="Search" />
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#848282" strokeWidth="1.5">
                <circle cx="8" cy="8" r="6" />
                <path d="m13 13 4 4" />
              </svg>
            </label>{" "}
            <div className="nav-tools">
              <a className="social" href="#" aria-label="Facebook">
                f
              </a>
              <a className="social" href="#" aria-label="TikTok">
                t
              </a>
              <a className="social" href="#" aria-label="Instagram">
                i
              </a>
              <a className="social" href="#" aria-label="X">
                x
              </a>
              <span className="lang-pill">EN</span>
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className="nav-right">
          <div className="m-panel" id="p-menu">
            <Link className="m-card" href="/menu">
              <img src="/assets/img/nav-menu.jpg" width="1560" height="960" alt="Our Menu panel" loading="lazy" />
              <span className="btn btn--white">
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
              </span>
            </Link>
          </div>
          <div className="m-panel" id="p-loc">
            <Link className="m-card" href="/locations">
              <img src="/assets/img/nav-locations.jpg" width="1560" height="960" alt="Locations panel" loading="lazy" />
              <span className="btn btn--white">
                <span className="btn__t">Find a Location</span>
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
              </span>
            </Link>
          </div>
          <div className="m-panel" id="p-fr">
            <Link className="m-card" href="/franchise">
              <img src="/assets/img/nav-franchise.jpg" width="1560" height="960" alt="Franchise panel" loading="lazy" />
              <span className="btn btn--white">
                <span className="btn__t">Become a Partner</span>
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
              </span>
            </Link>
          </div>
          <div className="m-panel" id="p-cat">
            <Link className="m-card half" href="/catering">
              <img
                src="/assets/img/nav-catering-1.jpg"
                width="680"
                height="800"
                alt="Catering panel, left card"
                loading="lazy"
              />
              <span className="btn btn--white">
                <span className="btn__t">Catering</span>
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
              </span>
            </Link>
            <Link className="m-card half" href="/catering">
              <img
                src="/assets/img/nav-catering-2.jpg"
                width="680"
                height="800"
                alt="Catering panel, right card"
                loading="lazy"
              />
              <span className="btn btn--white">
                <span className="btn__t">Corporate Orders</span>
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
              </span>
            </Link>
          </div>
          <div className="m-panel" id="p-rew">
            <Link className="m-card" href="/rewards">
              <img src="/assets/img/nav-rewards.jpg" width="1560" height="960" alt="Rewards panel" loading="lazy" />
              <span className="btn btn--white">
                <span className="btn__t">Join Rewards</span>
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
              </span>
            </Link>
          </div>
          <div className="m-panel m-panel--dis" id="p-dis">
            <div className="m-stack">
              <Link className="m-card" href="/about">
                <img
                  src="/assets/img/nav-about.jpg"
                  width="700"
                  height="420"
                  alt="Discover panel, top card"
                  loading="lazy"
                />
                <span className="m-lab">About Us</span>
              </Link>
              <Link className="m-card" href="/contact">
                <img
                  src="/assets/img/nav-contact.jpg"
                  width="700"
                  height="420"
                  alt="Discover panel, bottom card"
                  loading="lazy"
                />
                <span className="m-lab">Contact Us</span>
              </Link>
            </div>
            <div className="m-blogs">
              <h4>Featured Blogs</h4>
              <Link className="m-blog" href="/blog-post">
                <img src="/assets/img/blog-1.jpg" width="900" height="1000" alt="Blog thumbnail" loading="lazy" />
                <span>
                  <small>Category</small>
                  <b>Sample article title</b>
                  <em>Read More</em>
                </span>
              </Link>
              <Link className="m-blog" href="/blog-post">
                <img src="/assets/img/blog-2.jpg" width="900" height="1000" alt="Blog thumbnail" loading="lazy" />
                <span>
                  <small>Category</small>
                  <b>Sample article title</b>
                  <em>Read More</em>
                </span>
              </Link>
              <Link className="m-blog" href="/blog-post">
                <img src="/assets/img/blog-3.jpg" width="900" height="1000" alt="Blog thumbnail" loading="lazy" />
                <span>
                  <small>Category</small>
                  <b>Sample article title</b>
                  <em>Read More</em>
                </span>
              </Link>
            </div>
          </div>
        </div>{" "}
      </nav>{" "}
    </header>
  );
}
