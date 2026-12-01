import { socials } from '../content';
import { GithubIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from './BrandIcons';

const icons = { github: GithubIcon, linkedin: LinkedinIcon, youtube: YoutubeIcon, instagram: InstagramIcon };

export default function SocialLinks() {
  return (
    <ul className="socials">
      {socials.map(({ id, label, url }) => {
        const Icon = icons[id];
        return (
          <li key={id}>
            <a href={url} target="_blank" rel="me noreferrer" aria-label={label}><Icon size={20} /></a>
          </li>
        );
      })}
    </ul>
  );
}
