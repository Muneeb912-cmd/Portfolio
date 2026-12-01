import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../content';

const links = [
  ['work', 'Work'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="#home">{profile.name}</a>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="site-nav" className={open ? 'nav nav-open' : 'nav'} aria-label="Main">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
