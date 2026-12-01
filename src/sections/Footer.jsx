import { profile } from '../content';

export default function Footer({ onOpenTerminal }) {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <button type="button" className="link-button" onClick={onOpenTerminal}>Open the terminal</button>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
