import { useState } from 'react';
import { profile } from '../content';
import Section from './Section';
import SocialLinks from '../ui/SocialLinks';

const endpoint = 'https://formspree.io/f/mgejvpdz';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(`Form service returned ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  };

  return (
    <Section id="contact" title="Contact" intro="Have a project or a role in mind? Send a message.">
      <div className="contact-grid">
        <div>
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p className="muted">{profile.location}</p>
          <p><a href={`mailto:${profile.email}?subject=Resume%20request`}>Request my résumé</a></p>
          <SocialLinks />
        </div>
        <form className="form" action={endpoint} method="POST" onSubmit={submit}>
          <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" maxLength={200} required /></label>
          <label>Message<textarea name="message" rows={5} maxLength={5000} required /></label>
          <button className="button button-primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p role="status">
            {status === 'sent' && 'Thanks, your message was sent.'}
            {status === 'failed' && `Sending failed. Please email ${profile.email} instead.`}
          </p>
        </form>
      </div>
    </Section>
  );
}
