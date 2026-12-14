import Link from "next/link";

export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        {" "}
        <div className="footer-card">
          {" "}
          <div className="footer-top">
            {" "}
            <div className="footer-links">
              <div className="footer-col">
                <h4>EXPLORE</h4>
                <div>
                  <Link href="/menu">Our Menu</Link>
                  <Link href="/about">About Us</Link>
                  <Link href="/locations">Locations</Link>
                  <Link href="/franchise">Franchise</Link>
                  <Link href="/catering">Catering</Link>
                  <Link href="/gift-cards">Gift Cards</Link>
                </div>
              </div>
              <div className="footer-col">
                <h4>RESOURCES</h4>
                <div>
                  <Link href="/careers">Careers</Link>
                  <Link href="/blog">Blog</Link>
                  <Link href="/faqs">FAQs</Link>
                  <Link href="/rewards">Rewards</Link>
                  <Link href="/contact">Contact</Link>
                </div>
              </div>
            </div>{" "}
            <div>
              {" "}
              <h2 className="wrapup">
                WRAPSTREET<span>Newsletter</span>
              </h2>{" "}
              <p style={{ marginTop: "12px", maxWidth: "420px" }}>
                Subscribe to be the first to hear about new dishes, deals and offers.
              </p>{" "}
              <form className="newsletter" data-demo="">
                <input type="email" required placeholder="Your Email Address*" aria-label="Email address" />
                <button className="btn btn--white" style={{ paddingInline: "24px" }}>
                  <span className="btn__t">Subscribe</span>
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
              </form>{" "}
              <div className="socials">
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
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <svg className="wordmark" viewBox="0 0 1000 170" aria-hidden="true">
            <text x="0" y="160" textLength="1000" lengthAdjust="spacingAndGlyphs">
              WRAPSTREET
            </text>
          </svg>{" "}
          <div className="legal">
            <span>
              © <span id="year">{new Date().getFullYear()}</span> WRAPSTREET. ALL RIGHTS RESERVED
            </span>
            <nav>
              <Link href="/privacy">PRIVACY POLICY</Link>
              <Link href="/terms">TERMS OF USE</Link>
              <button className="to-top" aria-label="Back to top">
                <svg width="12" height="14" viewBox="0 0 12 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 13V2M1 7l5-5 5 5" />
                </svg>
              </button>
            </nav>
          </div>{" "}
        </div>{" "}
      </footer>
      <button className="chat-btn" aria-label="Open chat" aria-expanded="false">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M2 3h16v11H8l-4 4v-4H2z" />
        </svg>
      </button>
      <aside className="chat-box">
        <header>Chat with us</header>
        <div>
          Chat widget placeholder. Connect your chat service here.
          <span className="typing">
            <i />
            <i />
            <i />
          </span>
        </div>
      </aside>
      <div className="cookie" role="dialog" aria-label="Cookie notice" hidden>
        <p>This template shows a sample cookie notice. Add your own policy and connect your consent tool.</p>
        <div>
          <button className="btn btn--white" data-cookie="no">
            <span className="btn__t">Decline</span>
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
          <button className="btn" data-cookie="yes">
            <span className="btn__t">Accept</span>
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
      </div>
    </>
  );
}
