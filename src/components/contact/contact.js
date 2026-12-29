import React from 'react';
import { FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import { personalData } from '../../utils/data/personal-data';
import SectionHeading from '../helper/section-heading';
import Reveal from '../helper/reveal';
import TiltCard from '../helper/tilt-card';

const channels = [
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'in/shrutika-malve',
    cta: 'Send me a message',
    href: personalData.linkedIn,
    accent: 'from-violet-600/25 to-cyan-600/10',
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: 'ShrutikaM25',
    cta: 'Browse my code',
    href: personalData.github,
    accent: 'from-cyan-600/15 to-violet-600/10',
  },
];

const Contact = () => (
  <section id="contact" className="relative py-24 sm:py-32">
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10"
      style={{ background: 'radial-gradient(50% 45% at 50% 60%, rgba(139,92,246,0.14), transparent 70%)' }}
    />
    <div className="container-x">
      <SectionHeading
        index="07"
        eyebrow="Contact"
        title="Let's build something"
        highlight="together"
        subtitle="Have a role, project or idea in GenAI, full-stack or ML engineering? Reach out on LinkedIn or take a look at my code on GitHub."
        align="center"
      />

      <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
        {channels.map((channel, i) => {
          const Icon = channel.icon;
          return (
            <Reveal key={channel.label} delay={0.08 * i}>
              <TiltCard max={8} className={`card h-full rounded-2xl bg-gradient-to-br ${channel.accent}`}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col p-6 sm:p-8"
                  aria-label={`${channel.label}: ${channel.value}`}
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-600 text-2xl text-snow">
                    <Icon />
                  </span>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-slate-500">{channel.label}</p>
                  <p className="mt-1 break-words font-display text-xl font-semibold text-white sm:text-2xl">{channel.value}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 transition group-hover:gap-2.5 group-hover:text-white">
                    {channel.cta} <FiArrowUpRight />
                  </span>
                </a>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Contact;
