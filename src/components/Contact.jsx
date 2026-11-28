import { ArrowUpRight, CodeXml, FileText, Link2, Mail, Phone } from 'lucide-react';
import Reveal from './Reveal';
import { PROFILE } from '../data/profile';

const LINKS = [
  {
    key: 'Email',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: Mail,
  },
  {
    key: 'LinkedIn',
    value: 'in/arpit-aware',
    href: PROFILE.linkedin,
    icon: Link2,
    external: true,
  },
  {
    key: 'GitHub',
    value: 'ArpitAware',
    href: PROFILE.github,
    icon: CodeXml,
    external: true,
  },
  {
    key: 'Phone',
    value: PROFILE.phone,
    href: PROFILE.phoneHref,
    icon: Phone,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__inner">
        <div>
          <Reveal as="p" className="eyebrow">
            09 — Contact
          </Reveal>
          <Reveal as="h2" className="contact__title" delay={60}>
            Let’s build something <em>worth shipping</em>
          </Reveal>
          <Reveal delay={120}>
            <a className="contact__mail" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal as="p" className="body" delay={160} style={{ marginTop: '1.25rem', maxWidth: '42ch' }}>
            Open to full-time AI engineering roles, freelance builds and collaborations.
            I reply within a day.
          </Reveal>
        </div>

        <div className="contact__links">
          {LINKS.map((link, index) => {
            const IconCmp = link.icon;
            return (
              <Reveal key={link.key} delay={index * 60}>
                <a
                  className="clink"
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                >
                  <span className="clink__icon">
                    <IconCmp size={14} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span style={{ minWidth: 0 }}>
                    <span className="clink__k">{link.key}</span>
                    <span className="clink__v">{link.value}</span>
                  </span>
                </a>
              </Reveal>
            );
          })}
          <Reveal delay={240} style={{ gridColumn: '1 / -1' }}>
            <a className="clink" href={PROFILE.resume} target="_blank" rel="noreferrer noopener">
              <span className="clink__icon">
                <FileText size={14} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span style={{ minWidth: 0 }}>
                <span className="clink__k">Résumé</span>
                <span className="clink__v">PDF — one page</span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
