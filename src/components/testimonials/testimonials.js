import React from 'react';
import { FiMessageCircle } from 'react-icons/fi';
import { testimonials } from '../../utils/data/testimonials';
import SectionHeading from '../helper/section-heading';
import Reveal from '../helper/reveal';
import TiltCard from '../helper/tilt-card';

const Testimonials = () => (
  <section id="testimonials" className="relative py-24 sm:py-32">
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10"
      style={{ background: 'radial-gradient(60% 50% at 20% 60%, rgba(34,211,238,0.12), transparent 70%)' }}
    />
    <div className="container-x">
      <SectionHeading
        index="02.5"
        eyebrow="Testimonials"
        title="Kind words from"
        highlight="colleagues"
        subtitle="Feedback from managers, mentors and teammates I've worked with on real projects."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {testimonials.map((testimonial, i) => (
          <Reveal key={testimonial.id} delay={0.08 * i}>
            <TiltCard max={6} className="card group flex h-full flex-col justify-between gap-4 rounded-2xl bg-gradient-to-br dark:from-slate-800/40 dark:to-slate-900/40 from-slate-100 to-slate-50 p-6 dark:hover:border-cyan-400/30 hover:border-cyan-400/50">
              <div className="flex items-start justify-between">
                <FiMessageCircle className="text-2xl dark:text-cyan-400/60 text-cyan-600/60 group-hover:dark:text-cyan-300 group-hover:text-cyan-500" />
              </div>

              <blockquote>
                <p className="text-sm leading-relaxed dark:text-slate-200 text-slate-700">
                  "{testimonial.quote}"
                </p>
              </blockquote>

              <div className="border-t dark:border-white/10 border-slate-200 pt-4">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{testimonial.image}</div>
                  <div>
                    <p className="font-semibold dark:text-white text-slate-900">{testimonial.name}</p>
                    <p className="text-xs dark:text-slate-400 text-slate-600">
                      {testimonial.role} • {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
