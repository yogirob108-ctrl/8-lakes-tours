import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Creator offer · Summer 2027',
  description: 'Come ride Mongolia with us: the 2027 creator offer from 8 Lakes Tours.',
  alternates: { canonical: 'https://www.8lakestours.com/creators' },
  openGraph: {
    title: 'Come ride Mongolia with us · 8 Lakes Tours',
    description: 'The 2027 creator offer: 9 days with a herding family and a ride to the Eight Lakes.',
    url: 'https://www.8lakestours.com/creators',
    images: [{ url: '/images/creators/rider-to-the-lake.jpg', width: 2000, height: 1410, alt: 'A rider heading across the green steppe toward a lake' }],
  },
  robots: { index: false, follow: false },
};

const youGet = [
  'The full 9-day trip as our guest',
  'Transport from Ulaanbaatar to the family and back',
  'A reduced rate for a partner or friend',
];

const weAsk = [
  '3 reels in your own style',
  "Stories while you're out there (Starlink at base camp), with your link",
  '15 or so photos and clips, and the OK to run your posts as ads',
  'Everything up within 6 weeks',
];

export default function CreatorsPage() {
  return (
    <main className="cr">
      <Image
        className="cr-hero"
        src="/images/creators/rider-to-the-lake.jpg"
        alt="A rider heading across the green steppe toward a lake under big summer clouds"
        width={2000}
        height={1410}
        sizes="(max-width: 880px) 100vw, 880px"
        priority
      />

      <section className="cr-pad">
        <p className="cr-eyebrow">8 LAKES TOURS · CREATOR OFFER · SUMMER 2027</p>
        <h1>
          Come ride <em>Mongolia</em> with us.
        </h1>
        <p className="cr-lead">
          9 days with Ganbold&apos;s herding family and a 4-day ride to the Eight Lakes. I lived with them for a while
          and we built the trip together. Over half of every booking goes to them, and groups stay at 8 riders.
        </p>
        <p className="cr-eyebrow">BEGINNERS WELCOME · 8 RIDERS MAX</p>
      </section>

      <div className="cr-pad cr-pair">
        <Image
          className="cr-tall"
          src="/images/rob-zaher-host-deel.jpg"
          alt="Robert and Ganbold standing together in traditional deels on the green steppe"
          width={1800}
          height={1200}
          sizes="(max-width: 880px) 50vw, 400px"
          style={{ objectPosition: 'center 30%' }}
        />
        <Image
          className="cr-tall"
          src="/images/creators/host-mother-son.jpg"
          alt="A guest in a green deel with the host mother and her young son"
          width={1200}
          height={1800}
          sizes="(max-width: 880px) 50vw, 400px"
          style={{ objectPosition: 'center 40%' }}
        />
      </div>

      <div className="cr-pad cr-boxes">
        <div className="cr-box cr-dark">
          <span className="cr-label">YOU GET</span>
          {youGet.map((item) => (
            <span key={item}>{item}</span>
          ))}
          <span className="cr-gold">$200 for every rider who books through your link</span>
        </div>
        <div className="cr-box cr-light">
          <span className="cr-label">WE ASK</span>
          {weAsk.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      <div className="cr-pad cr-dates">
        <span className="cr-label">DATES</span>
        <span className="cr-date-list">June 5 – 13 · June 29 – July 7 · July 13 – 21</span>
        <span className="cr-note">We&apos;re hosting only a few creators in 2027.</span>
      </div>

      <div className="cr-pad">
        <Image
          className="cr-wide"
          src="/images/creators/herders-bw.jpg"
          alt="Herders driving horses across the plain below dark hills, in black and white"
          width={1800}
          height={1200}
          sizes="(max-width: 880px) 100vw, 800px"
          style={{ objectPosition: 'center 68%' }}
        />
      </div>

      <div className="cr-pad cr-pair cr-pair-tight">
        <Image
          className="cr-mid"
          src="/images/creators/forest-ride.jpg"
          alt="Riders in single file through a green larch forest"
          width={1024}
          height={768}
          sizes="(max-width: 880px) 50vw, 400px"
        />
        <Image
          className="cr-mid"
          src="/images/creators/horse-ears.jpg"
          alt="The view between a horse's ears across a wide valley"
          width={1182}
          height={665}
          sizes="(max-width: 880px) 50vw, 400px"
        />
      </div>

      <footer className="cr-pad cr-end">
        <div className="cr-sign">
          <a className="cr-reply" href="mailto:info@8lakestours.com?subject=Creator%20offer%202027">
            Reply and we&apos;ll plan it together.
          </a>
          <span>
            Robert Zaher · <a href="mailto:info@8lakestours.com">info@8lakestours.com</a> ·{' '}
            <a href="https://www.instagram.com/8lakestours">@8lakestours</a>
          </span>
        </div>
        <p className="cr-rating">★ 5.0 on Google and Tripadvisor</p>
        <p className="cr-note">You cover flights to Ulaanbaatar, a visa if needed, and riding insurance.</p>
      </footer>

      <style>{`
        body:has(.cr) { background: #f4ede1; }
        .cr { width: 100%; max-width: 880px; margin: 0 auto; background: #f4ede1; color: #2b2219; font-family: var(--font-jost), system-ui, sans-serif; font-weight: 300; padding-bottom: 40px; }
        .cr img { display: block; width: 100%; object-fit: cover; }
        .cr-hero { height: min(520px, 62vw); object-position: center 45%; }
        .cr-pad { padding: 28px 40px 0; }
        .cr h1 { margin: 10px 0; font-family: var(--font-cormorant), serif; font-weight: 400; font-size: clamp(36px, 6vw, 48px); line-height: 1.05; }
        .cr h1 em { color: #7d4f1c; }
        .cr-eyebrow, .cr-label { margin: 0; font-size: 12px; letter-spacing: 0.2em; color: #7d4f1c; font-weight: 400; }
        .cr-lead { margin: 0 0 10px; font-size: 16px; line-height: 1.6; color: #4a3d30; }
        .cr-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .cr-pair-tight { padding-top: 12px; }
        .cr-tall { height: min(440px, 60vw); border-radius: 8px; }
        .cr-mid { height: min(340px, 45vw); border-radius: 8px; }
        .cr-wide { height: min(420px, 55vw); border-radius: 8px; }
        .cr-boxes { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; }
        .cr-box { border-radius: 8px; padding: 22px 24px; display: flex; flex-direction: column; gap: 9px; font-size: 15px; line-height: 1.5; }
        .cr-dark { background: #2b2219; color: #e6dccb; }
        .cr-dark .cr-label, .cr-gold { color: #e3c48f; }
        .cr-gold { font-weight: 500; }
        .cr-light { background: #ebe1cf; color: #4a3d30; }
        .cr-dates { display: flex; flex-wrap: wrap; gap: 8px 20px; align-items: baseline; padding-top: 22px; }
        .cr-date-list { font-family: var(--font-cormorant), serif; font-size: 24px; }
        .cr-note { flex-basis: 100%; margin: 0; font-size: 14px; color: #6b5d4c; }
        .cr-end { padding-top: 28px; }
        .cr-rating { margin: 0 0 6px; font-size: 14px; color: #7d4f1c; }
        .cr-sign { border-top: 1px solid #c9b89c; padding-top: 18px; margin-bottom: 10px; display: flex; flex-wrap: wrap; gap: 8px 24px; align-items: baseline; font-size: 15px; color: #6b5d4c; }
        .cr-sign a { color: #7d4f1c; }
        .cr .cr-reply { font-family: var(--font-cormorant), serif; font-size: 26px; color: #2b2219; text-decoration: none; }
        @media (max-width: 560px) { .cr-pad { padding-left: 18px; padding-right: 18px; } }
      `}</style>
    </main>
  );
}
