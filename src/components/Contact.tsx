import { Envelope, PixelIcon } from './PixelIcons';
import { Copy, Github, Linkedin, Send } from 'lucide-react';
import { email, github, linkedin } from '../data/portfolio';

export function Contact() {
  return (
    <section id="contact" className="section contact">
      <div>
        <h2><Envelope />Get in touch</h2>
        <p>Have a project in mind or a role on your team? I’d love to hear what you’re working on.</p>
        <div className="address"><a className="email" href={`mailto:${email}`}><PixelIcon name="mail" /> {email}</a><button type="button" hidden className="icon" id="copy" aria-label="Copy email address"><Copy /></button></div>
        <span id="copied" role="status" />
        <div className="contact-links">
          <a href={github}><Github /> GitHub <PixelIcon name="external" /></a>
          <a href={linkedin}><Linkedin /> LinkedIn <PixelIcon name="external" /></a>
        </div>
      </div>
      <form id="message" hidden>
        <label>Your name<input required autoComplete="name" name="name" maxLength={120} /></label>
        <label>Email address<input required autoComplete="email" name="email" type="email" maxLength={254} /></label>
        <label className="wide">Message<textarea required rows={4} name="message" maxLength={4000} /></label>
        <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" aria-label="Leave this field blank" />
        <div className="wide">
          <button className="button solid" type="submit"><span>Send message</span><Send /></button>
          <p role="status"></p>
        </div>
      </form>
    </section>
  );
}
