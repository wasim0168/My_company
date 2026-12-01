import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  { title: 'Web Development', text: 'Custom, responsive web applications.' },
  { title: 'Mobile Apps', text: 'iOS and Android apps.' },
  { title: 'UI/UX Design', text: 'Clear, user-centered interfaces.' },
  { title: 'E-commerce', text: 'Online stores with secure payments.' },
  { title: 'SEO & Marketing', text: 'More visibility and targeted traffic.' },
  { title: 'Cloud & DevOps', text: 'Reliable infrastructure and deployment.' },
];

const steps = [
  { title: 'Discovery', text: 'Goals, audience, requirements.' },
  { title: 'Planning', text: 'Scope, tech stack, timeline.' },
  { title: 'Build', text: 'Design and development with reviews.' },
  { title: 'Launch & support', text: 'Deployment, training, updates.' },
];

const clients = [
  { name: 'Ather Trading', type: 'E-commerce platform' },
  { name: 'JK Auto Electronic Works', type: 'Automotive electronics' },
  { name: 'Shamsh Eco Renew Recycling', type: 'Sustainable solutions' },
];

const Card = ({ title, text }) => (
  <div className="rounded-lg border border-gray-200 bg-white p-5">
    <h3 className="mb-2 text-[17px] font-bold text-gray-900">{title}</h3>
    <p className="leading-relaxed text-gray-600">{text}</p>
  </div>
);

const Home = () => (
  <div className="bg-white text-gray-900">
    {/* Hero */}
    <section className="mx-auto max-w-[760px] px-6 py-16 md:py-22">
      <h1 className="mb-4 text-[32px] font-bold leading-tight md:text-5xl md:leading-[1.15]">
        Websites and apps built for growing businesses
      </h1>
      <p className="mb-7 text-lg leading-relaxed text-gray-600">
        Resicode Solutions designs and builds web, mobile and e-commerce products. A simple process
        and clear communication from first call to launch.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link to="/contact" className="rounded-md bg-indigo-600 px-5 py-3 text-center text-[15px] font-semibold text-white hover:bg-indigo-800">
          Get a free consultation
        </Link>
        <Link to="/services" className="rounded-md border border-gray-300 px-5 py-3 text-center text-[15px] font-semibold text-gray-900 hover:border-indigo-600">
          View services
        </Link>
      </div>
    </section>

    {/* What we do */}
    <section className="border-y border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-[1080px] px-6 py-16">
        <h2 className="mb-7 text-[28px] font-bold">What we do</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s) => <Card key={s.title} {...s} />)}
        </div>
      </div>
    </section>

    {/* How we work */}
    <section className="mx-auto max-w-[1080px] px-6 py-16">
      <h2 className="mb-7 text-[28px] font-bold">How we work</h2>
      <ol className="grid gap-5 md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title}>
            <div className="mb-1.5 text-[13px] font-semibold text-indigo-600">{i + 1}</div>
            <h3 className="mb-1.5 text-[17px] font-bold">{s.title}</h3>
            <p className="leading-relaxed text-gray-600">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>

    {/* Clients */}
    <section className="border-y border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-[1080px] px-6 py-16">
        <h2 className="mb-7 text-[28px] font-bold">Clients</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {clients.map((c) => <Card key={c.name} title={c.name} text={c.type} />)}
        </div>
      </div>
    </section>

    {/* Call to action */}
    <section className="mx-auto max-w-[640px] px-6 py-16 text-center">
      <h2 className="mb-3 text-[28px] font-bold">Have a project in mind?</h2>
      <p className="mb-6 text-gray-600">Tell us what you need. We reply within 24 hours.</p>
      <Link to="/contact" className="inline-block rounded-md bg-indigo-600 px-5 py-3 text-[15px] font-semibold text-white hover:bg-indigo-800">
        Contact us
      </Link>
    </section>
  </div>
);

export default Home;
