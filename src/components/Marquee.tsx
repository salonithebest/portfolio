import { profile } from '../data/profile';

/** Two counter-moving rows. Their skew follows scroll velocity (--vel). */
export default function Marquee() {
  const row = [...profile.marqueeWords, ...profile.marqueeWords];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-row marquee-row--a">
        <div className="marquee-track">
          {row.map((w, i) => (
            <span key={`a${i}`}>{w}<b>✦</b></span>
          ))}
        </div>
      </div>
      <div className="marquee-row marquee-row--b">
        <div className="marquee-track">
          {[...row].reverse().map((w, i) => (
            <span key={`b${i}`} className="outline">{w}<b>✦</b></span>
          ))}
        </div>
      </div>
    </div>
  );
}
