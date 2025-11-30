import Head from "next/head";
import {useRouter} from "next/router";
import Link from "next/link";
import {useEffect, useState} from "react";

const OFFER_MAP = {
  "go-car-quote-auto-insurance": {
    id: "go-car-quote-auto-insurance",
    label: "CAR QUOTE AUTO",
    desc: "Auto insurance quote — affiliate link"
  },
  "super-auto-budget": {
    id: "super-auto-budget",
    label: "Super Auto Budget",
    desc: "Auto budget — affiliate link"
  },
  "auto-quote-hub": {
    id: "auto-quote-hub",
    label: "Auto Quote Hub",
    desc: "Auto quote hub — affiliate link"
  }
};

export default function Search() {
  const r = useRouter();
  const [selected, setSelected] = useState(null);

  useEffect(()=>{
    if (r.isReady){
      const t = r.query.tile;
      if (t && OFFER_MAP[t]) setSelected(OFFER_MAP[t]);
    }
  }, [r.isReady, r.query]);

  return (
    <>
      <Head>
        <title>Offers • Auto Quotes</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="stylesheet" href="/styles.css" />
      </Head>

      <main className="container">
        <header style={{marginBottom:20}}>
          <Link href="/" legacyBehavior><a style={{color:"inherit", textDecoration:"none"}}>&larr; Back</a></Link>
          <h1 style={{marginTop:10}}>Available Offers</h1>
          <div style={{color:"#9aa6bd"}}>Tap any offer to continue</div>
        </header>

        <section className="offers" aria-label="Offers list">
          {Object.values(OFFER_MAP).map(o => (
            <a
              key={o.id}
              className="offer-card"
              href={`/api/go?id=${encodeURIComponent(o.id)}`}
              rel="noreferrer"
            >
              <div className="offer-info">
                <div style={{width:44, height:44, borderRadius:10, background:"linear-gradient(135deg,#06b6d4,#3b82f6)", display:"flex", alignItems:"center", justifyContent:"center", color:"#07202a", fontWeight:700}}>
                  {o.label.split(" ").slice(0,1)[0].slice(0,1)}
                </div>
                <div>
                  <div style={{fontWeight:700}}>{o.label}</div>
                  <div style={{color:"#9aa6bd", fontSize:13}}>{o.desc}</div>
                </div>
              </div>
              <div className="badge">Open</div>
            </a>
          ))}
        </section>

        <p className="small">If you were sent here from the homepage, we selected the offer you tapped. If nothing happens after clicking, check adblockers or CSP settings.</p>
      </main>
    </>
  );
}
