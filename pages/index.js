import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <title>Auto Quotes • Choose Offer</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="stylesheet" href="/styles.css" />
      </Head>

      <main className="container">
        <header className="header">
          <div className="logo" dangerouslySetInnerHTML={ {__html: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" fill="none"><rect width="64" height="64" rx="12" fill="url(#g)"/><path d="M18 40c4-6 8-10 14-10s10 4 14 10" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 28h24" stroke="white" stroke-opacity="0.85" stroke-width="2.5" stroke-linecap="round"/><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#06b6d4"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs></svg>` } } />
          <div>
            <div className="title">Auto Quotes</div>
            <div className="subtitle">Fast, mobile-first offers — pick one and get the best quote</div>
          </div>
        </header>

        <section className="hero" aria-label="Offer tiles">
          <Link href="/search?tile=go-car-quote-auto-insurance" className="tile" legacyBehavior>
            <a className="tile">
              <h3>CAR QUOTE AUTO</h3>
              <p>Quick insurance quotes — optimized for conversions.</p>
            </a>
          </Link>

          <Link href="/search?tile=super-auto-budget" className="tile" legacyBehavior>
            <a className="tile">
              <h3>Super Auto Budget</h3>
              <p>Budget-friendly quotes with high acceptance rates.</p>
            </a>
          </Link>

          <Link href="/search?tile=auto-quote-hub" className="tile" legacyBehavior>
            <a className="tile">
              <h3>Auto Quote Hub</h3>
              <p>All-in-one hub for multiple auto offers.</p>
            </a>
          </Link>
        </section>

        <p className="small">Tap a tile to view available offers. Works on all devices.</p>
      </main>
    </>
  );
}
