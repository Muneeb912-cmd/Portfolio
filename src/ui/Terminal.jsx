import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { experience, featuredProjects, organization, profile, skills, socials } from '../content';

const commands = {
  about: () => [...profile.about, organization.summary],
  projects: () => featuredProjects.map((p) => `${p.name}: ${p.summary}`),
  skills: () => skills.map((s) => `${s.group}: ${s.items.join(', ')}`),
  experience: () => experience.map((e) => `${e.role}, ${e.organization} (${e.period})`),
  contact: () => [profile.email, ...socials.map((s) => `${s.label}: ${s.url}`)],
};
const help = `Commands: ${Object.keys(commands).join(', ')}, clear, exit`;

export default function Terminal({ onClose }) {
  const dialogRef = useRef(null);
  const endRef = useRef(null);
  const [lines, setLines] = useState([help]);

  // Braces matter: an effect must not return a value, and scrollIntoView can return a Promise.
  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);
  useEffect(() => {
    endRef.current.scrollIntoView({ block: 'nearest' });
  }, [lines]);

  const run = (event) => {
    event.preventDefault();
    const input = event.currentTarget.elements.command;
    const command = input.value.trim().toLowerCase();
    input.value = '';
    if (!command) return;
    if (command === 'exit') return onClose();
    if (command === 'clear') return setLines([help]);
    const output = Object.hasOwn(commands, command) ? commands[command]() : [`Unknown command. ${help}`];
    setLines((previous) => [...previous, `> ${command}`, ...output]);
  };

  return (
    <dialog ref={dialogRef} className="terminal" aria-label="Terminal" onClose={onClose}>
      <button type="button" className="terminal-close" aria-label="Close terminal" onClick={onClose}><X size={18} /></button>
      <div className="terminal-output" aria-live="polite">
        {lines.map((line, index) => <p key={index}>{line}</p>)}
        <span ref={endRef} />
      </div>
      <form onSubmit={run}>
        <label className="sr-only" htmlFor="command">Command</label>
        <input id="command" name="command" placeholder="Type a command" autoComplete="off" autoFocus />
      </form>
    </dialog>
  );
}
