import { profile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="bg-[#EED0A7] border-t border-rust/15 py-7 px-5 text-center">
      <p className="text-[13.5px] font-medium text-chocolate/75 m-0">
        Crafted by <strong className="text-chocolate font-semibold">{profile.name}</strong> ·{' '}
        {profile.location} · {profile.year}
      </p>
    </footer>
  );
}
