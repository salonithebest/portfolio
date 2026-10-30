const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#hackathon', label: 'Hackathon' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <header className="nav">
      <a href="#top" className="nav-mark" data-cursor="hover" aria-label="Back to top"><span className="mono">SS</span></a>
      <nav aria-label="Primary">
        <ul className="nav-links">
          {links.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} className="nav-link" data-cursor="hover">
                <span className="mono nav-index">0{i + 1}</span>{l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
