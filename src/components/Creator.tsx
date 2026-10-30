import { profile } from '../data/profile';
import Reveal from './Reveal';

export default function Creator() {
  return (
    <section id="creator" className="creator" aria-labelledby="creator-title">
      <Reveal>
        <p className="eyebrow mono">03 — Creator</p>
        <h2 id="creator-title" className="creator-title">
          Teaching MERN,<br /><span className="wiggle">the fun way.</span>
        </h2>
        <p className="creator-body">{profile.creator.body}</p>
        <a href={profile.contact.instagram} target="_blank" rel="noreferrer noopener" className="btn btn--ink" data-cursor="hover">
          Follow {profile.creator.handle} <span aria-hidden="true">↗</span>
        </a>
      </Reveal>
    </section>
  );
}
