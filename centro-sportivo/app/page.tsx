import Link from 'next/link'

export default function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;900&family=Barlow:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .page { display: flex; min-height: 100vh; font-family: 'Barlow', sans-serif; background: #fff; }

        /* LEFT */
        .left {
          position: relative;
          width: 52%;
          background: #0d4f1c;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 48px;
        }
        .grass {
          position: absolute; inset: 0;
          background-image: repeating-linear-gradient(
            180deg,
            rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 40px,
            transparent 40px, transparent 80px
          );
        }
        .pitch-circle {
          position: absolute; top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 340px; height: 340px;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.1);
        }
        .pitch-circle::before {
          content: ''; position: absolute; inset: 24px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.06);
        }
        .center-dot {
          position: absolute; top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 10px; height: 10px;
          border-radius: 50%; background: rgba(255,255,255,0.18);
        }
        .stripe {
          position: absolute; top: -60px; right: -40px;
          width: 110px; height: 110%;
          background: rgba(74,222,128,0.05);
          transform: rotate(-8deg);
        }
        .ball-wrap {
          position: absolute; top: 50%; left: 50%;
          transform: translate(-50%, -58%);
          animation: float 4s ease-in-out infinite;
          filter: drop-shadow(0 24px 40px rgba(0,0,0,0.5));
        }
        @keyframes float {
          0%,100% { transform: translate(-50%, -58%); }
          50%      { transform: translate(-50%, -64%); }
        }
        .left-tag {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(74,222,128,0.13);
          border: 1px solid rgba(74,222,128,0.28);
          color: #4ade80; font-size: 11px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 5px 13px; border-radius: 999px; margin-bottom: 16px;
        }
        .left-tag span { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; }
        .left-headline {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900; font-size: clamp(40px,4vw,58px);
          line-height: 1; color: #fff; text-transform: uppercase;
          letter-spacing: -0.01em; margin-bottom: 10px;
        }
        .left-headline em { font-style: normal; color: #4ade80; display: block; }
        .left-sub { color: rgba(255,255,255,0.4); font-size: 13px; line-height: 1.6; max-width: 280px; }

        /* RIGHT */
        .right {
          flex: 1; display: flex; flex-direction: column;
          padding: 0 64px; justify-content: center;
          background: #fff; position: relative;
        }
        .nav {
          position: absolute; top: 32px; right: 48px;
          display: flex; gap: 10px; align-items: center;
        }
        .nav-logo {
          position: absolute; top: 32px; left: 48px;
          display: flex; align-items: center; gap: 8px;
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900; font-size: 18px; color: #0d4f1c;
          text-transform: uppercase; letter-spacing: 0.04em; text-decoration: none;
        }
        .btn-out {
          font-weight: 600; font-size: 13px; padding: 8px 20px;
          border-radius: 8px; border: 1.5px solid #d1d5db; color: #374151;
          background: transparent; text-decoration: none;
          transition: border-color .2s, color .2s;
        }
        .btn-out:hover { border-color: #0d4f1c; color: #0d4f1c; }
        .btn-fill {
          font-weight: 700; font-size: 13px; padding: 8px 20px;
          border-radius: 8px; border: none; background: #0d4f1c;
          color: #fff; text-decoration: none; transition: background .2s;
        }
        .btn-fill:hover { background: #166534; }

        .eyebrow {
          font-size: 11px; font-weight: 700; letter-spacing: 0.14em;
          text-transform: uppercase; color: #16a34a; margin-bottom: 16px;
        }
        .hero-title {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900; font-size: clamp(42px,4.5vw,64px);
          line-height: 1.0; color: #0a0a0a; text-transform: uppercase;
          letter-spacing: -0.02em; margin-bottom: 20px;
        }
        .hero-title span { color: #15803d; }
        .hero-body {
          font-size: 15px; color: #6b7280; line-height: 1.7;
          max-width: 340px; margin-bottom: 36px;
        }
        .cta-group { display: flex; gap: 14px; align-items: center; margin-bottom: 52px; }
        .cta-main {
          display: inline-flex; align-items: center; gap: 8px;
          background: #0d4f1c; color: #fff;
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700; font-size: 17px;
          letter-spacing: 0.04em; text-transform: uppercase;
          padding: 14px 30px; border-radius: 10px; text-decoration: none;
          transition: background .2s, transform .15s;
        }
        .cta-main:hover { background: #166534; transform: translateY(-1px); }
        .cta-sec {
          font-size: 13px; font-weight: 600; color: #9ca3af;
          text-decoration: none; transition: color .2s;
        }
        .cta-sec:hover { color: #0d4f1c; }
        .stats { display: flex; border-top: 1px solid #f3f4f6; padding-top: 28px; }
        .stat { flex: 1; padding-right: 24px; }
        .stat + .stat { padding-left: 24px; border-left: 1px solid #f3f4f6; }
        .stat-num {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900; font-size: 34px; color: #0d4f1c;
          line-height: 1; margin-bottom: 4px;
        }
        .stat-lbl {
          font-size: 11px; font-weight: 700; color: #9ca3af;
          text-transform: uppercase; letter-spacing: 0.08em;
        }

        @media (max-width: 768px) {
          .page { flex-direction: column; }
          .left { width: 100%; min-height: 280px; padding: 32px; }
          .ball-wrap { top: 42%; }
          .right { padding: 80px 32px 48px; }
          .nav { right: 24px; top: 24px; }
          .nav-logo { left: 24px; top: 24px; }
        }
      `}</style>

      <div className="page">

        {/* ── LEFT ── */}
        <div className="left">
          <div className="grass" />
          <div className="stripe" />
          <div className="pitch-circle" />
          <div className="center-dot" />

          <div className="ball-wrap">
            <svg width="176" height="176" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="90" cy="90" r="86" fill="white" />
              <polygon points="90,18 109,32 102,55 78,55 71,32" fill="#111" />
              <polygon points="148,62 163,82 155,104 133,104 124,83" fill="#111" />
              <polygon points="131,142 111,156 90,148 82,126 104,112" fill="#111" />
              <polygon points="49,142 28,128 30,105 52,96 69,112" fill="#111" />
              <polygon points="17,76 32,58 55,63 62,85 44,101" fill="#111" />
              <line x1="90" y1="18" x2="71" y2="32" stroke="#bbb" strokeWidth="1" opacity="0.5"/>
              <line x1="90" y1="18" x2="109" y2="32" stroke="#bbb" strokeWidth="1" opacity="0.5"/>
              <line x1="102" y1="55" x2="124" y2="83" stroke="#bbb" strokeWidth="1" opacity="0.5"/>
              <line x1="78" y1="55" x2="62" y2="85" stroke="#bbb" strokeWidth="1" opacity="0.5"/>
              <line x1="133" y1="104" x2="131" y2="142" stroke="#bbb" strokeWidth="1" opacity="0.5"/>
              <line x1="52" y1="96" x2="49" y2="142" stroke="#bbb" strokeWidth="1" opacity="0.5"/>
              <line x1="104" y1="112" x2="82" y2="126" stroke="#bbb" strokeWidth="1" opacity="0.5"/>
              <line x1="44" y1="101" x2="30" y2="105" stroke="#bbb" strokeWidth="1" opacity="0.5"/>
              <line x1="163" y1="82" x2="148" y2="62" stroke="#bbb" strokeWidth="1" opacity="0.5"/>
              <line x1="32" y1="58" x2="17" y2="76" stroke="#bbb" strokeWidth="1" opacity="0.5"/>
              <ellipse cx="68" cy="52" rx="18" ry="10" fill="white" opacity="0.14" transform="rotate(-30 68 52)"/>
            </svg>
          </div>

          <div style={{ position: 'relative', zIndex: 2 }}>
            <div className="left-tag"><span />Campo disponibile ora</div>
            <div className="left-headline">
              Gioca.<br /><em>Vinci.</em>Ripeti.
            </div>
            <p className="left-sub">Il tuo campo ti aspetta. Prenota in pochi secondi.</p>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="right">
          <a href="/" className="nav-logo">⚽ CS Panoramica</a>
          <div className="nav">
            <Link href="/login" className="btn-out">Accedi</Link>
            <Link href="/registrazione" className="btn-fill">Registrati</Link>
          </div>

          <p className="eyebrow">⚽ Centro Sportivo Panoramica</p>
          <h1 className="hero-title">
            Prenota il<br />
            tuo <span>campo</span><br />
            online
          </h1>
          <p className="hero-body">
            Scegli l'orario, scegli il campo, paga in sicurezza. Tutto da telefono o computer, in meno di un minuto.
          </p>

          <div className="cta-group">
            <Link href="/prenotazioni" className="cta-main">Prenota ora →</Link>
            <Link href="/campi" className="cta-sec">Scopri i campi →</Link>
          </div>

          <div className="stats">
            <div className="stat">
              <div className="stat-num">12</div>
              <div className="stat-lbl">Campi</div>
            </div>
            <div className="stat">
              <div className="stat-num">2.4k+</div>
              <div className="stat-lbl">Prenotazioni</div>
            </div>
            <div className="stat">
              <div className="stat-num">7/7</div>
              <div className="stat-lbl">Giorni aperti</div>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}
