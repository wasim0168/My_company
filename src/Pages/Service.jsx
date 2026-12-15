import React from 'react'
import { useState } from 'react';
import { services } from '../data/services'
import Button from '../Components/Button'
import hero from "../assets/images/hero.jpg"
const heading = "text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-7xl";
const accent = "font-serif italic font-normal text-brand";
const label = "mb-4 flex items-center gap-2 font-mono text-xs tracking-widest text-white uppercase";

// Line-art figure shown on the right, same style as the PDF
function FigurePanel({ number, className = "" }) {
  return (
    <div className={`relative flex aspect-square items-center justify-center border border-white/10 bg-[#111] ${className}`}>
      <span className="absolute top-4 left-4 font-mono text-[11px] tracking-widest text-brand uppercase">
        RSC / Fig. {number}
      </span>
      <svg viewBox="0 0 200 200" className="w-2/3 text-brand" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="100" cy="100" r="80" strokeDasharray="2 6" opacity="0.5" />
        <path d="M100 30 L170 100 L100 170 L30 100 Z" />
        <path d="M30 100 H170 M100 30 V170 M55 55 L145 145 M145 55 L55 145" opacity="0.6" />
      </svg>
      <span className="absolute right-4 bottom-4 text-brand">+</span>
    </div>
  );
}

function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex];

  return (
    <main>
      {/* Hero */}
      <section className="bg-ink px-6 pt-20 pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className={label}>01 / Services</p>
            <h1 className={heading}>
              We turn ideas <br />
              into <span className={accent}>digital</span>
              <br />
              <span className={accent}>reality.</span>
            </h1>
            <p className="mt-8 max-w-md text-lg text-gray-400">
              Six disciplines, one studio. Explore how we take products from concept to launch.
            </p>
          </div>
          <img src={hero} />
        </div>
      </section>

      {/* Index + detail */}
      <section className="border-t border-white/10 bg-ink px-6 pb-24">
        <div className="mx-auto grid max-w-6xl gap-12 pt-16 md:grid-cols-[260px_1fr_1fr]">
          {/* Index sidebar */}
          <aside>
            <p className="mb-4 font-mono text-xs tracking-widest text-gray-500 uppercase">
              Index / {String(services.length).padStart(2, "0")}
            </p>
            <ul className="border-t border-white/10">
              {services.map((service, i) => (
                <li key={service.id} className="border-b border-white/10">
                  <button
                    onClick={() => setActiveIndex(i)}
                    className={`flex w-full items-center gap-3 px-3 py-4 text-left text-sm font-bold transition-colors ${i === activeIndex
                        ? "bg-white/5 text-brand"
                        : "text-white hover:text-brand"
                      }`}
                  >
                    <span className="font-mono text-xs">{service.number}</span>
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Detail text */}
          <div className="self-center">
            <p className={label}>Discipline / {active.number}</p>
            <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
              {active.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-400">{active.description}</p>

            <ul className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-8">
              {active.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-white">
                  <span className="text-brand">↗</span>
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Button to="/contact" variant="outline" arrow>Discuss this service</Button>
            </div>
          </div>

          {/* Figure */}
          {/* Figure */}
          <div className="self-center border border-white/10 bg-white/[0.02] p-6">
            <p className="mb-4 font-mono text-xs tracking-widest text-brand uppercase">
              RSC / FIG. {active.number}
            </p>
            <img
              src={active.img}
              alt={active.title}
              className="h-72 w-full object-contain transition-all duration-300"
            />
          </div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-white/10 bg-[#111] px-6 py-32">
        <div className="mx-auto max-w-6xl">
          <p className={label}>Next move / Yours</p>
          <h2 className="mb-10 text-5xl font-extrabold leading-tight tracking-tight text-white md:text-7xl">
            LET'S BUILD <span className={accent}>something.</span>
          </h2>
          <Button to="/contact" arrow>Start a project</Button>
        </div>
      </section>
    </main>
  );
}

export default Services;