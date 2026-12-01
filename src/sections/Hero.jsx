import { profile } from '../content';
import SocialLinks from '../ui/SocialLinks';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="status">Available for freelance and contract work</p>
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.role} at {profile.employer.name}, {profile.location}</p>
          <p className="hero-tagline">{profile.tagline}</p>
          <div className="actions">
            <a className="button button-primary" href="#work">See my work</a>
            <a className="button" href="#contact">Get in touch</a>
          </div>
          <SocialLinks />
        </div>
        {profile.photo && (
          <img
            className="portrait"
            src={`${import.meta.env.BASE_URL}${profile.photo}`}
            alt={`${profile.name}, ${profile.role}`}
            width="320"
            height="320"
          />
        )}
      </div>
    </section>
  );
}
