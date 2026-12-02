import React from 'react';
// import ServiceCard from '../Components/ServiceCard';
import ServiceCard from '../Components/ServiceCard';
import Start from '../Components/Start';

const offers = [
  { title: 'Web Development', text: 'Custom websites built for performance and responsiveness.' },
  { title: 'UI/UX Design', text: 'Intuitive, user-centered interfaces.' },
  { title: 'E-commerce Solutions', text: 'Online stores with secure payments and inventory management.' },
  { title: 'SEO & Maintenance', text: 'Optimization, security updates and monitoring.' },
  { title: 'Web Applications', text: 'Scalable apps with robust backends.' },
  { title: 'Custom Solutions', text: 'Software tailored to your workflow.' },
];

const values = [
  { title: 'Innovation', text: 'We stay current with technology trends.' },
  { title: 'Quality', text: 'Excellence is our standard in every project.' },
  { title: 'Collaboration', text: 'We work closely with you to understand your needs.' },
  { title: 'Reliability', text: 'Consistent delivery and ongoing support.' },
];

const journey = [
  { year: '2024', title: 'Foundation', text: 'Resicode was born to simplify technology for businesses.' },
  { year: '2025', title: 'First breakthrough', text: 'Delivered our first successful projects.' },
  { year: '2025', title: 'Expansion', text: 'Grew the team and began serving Indian and international clients.' },
  { year: '2026', title: 'Innovation', text: 'Introduced AI-powered solutions and advanced web technologies.' },
];

const team = [
  { title: 'Devesh Wadibhasme', text: 'Full-stack development: scalable architecture and backend systems.' },
  { title: 'Sufiyan Khan', text: 'Responsive, user-friendly interfaces and modern design.' },
  { title: 'Wasim Sheikh', text: 'Chairman: strategic vision and business development.' },
];

const About = () => (
  <div className="bg-white text-gray-900">
    {/* Header */}
    <header className="mx-auto max-w-[760px] px-6 pb-10 pt-[72px]">
      <h1 className="mb-3 text-[32px] font-bold leading-tight md:text-[40px]">About Resicode</h1>
      <p className="text-lg leading-relaxed text-gray-600">
        Resicode was founded in 2024 with a simple goal: make technology easier for businesses. We
        build scalable, modern and user-friendly web products.
      </p>
    </header>

    {/* What we offer */}
    <section className="border-y border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-[1080px] px-6 py-16">
        <h2 className="mb-7 text-[28px] font-bold">What we offer</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {offers.map((o) => <ServiceCard key={o.title} {...o} />)}
        </div>
      </div>
    </section>

    {/* Our values */}
    <section className="mx-auto max-w-[1080px] px-6 py-16">
      <h2 className="mb-7 text-[28px] font-bold">Our values</h2>
      <div className="grid gap-5 md:grid-cols-4">
        {values.map((v) => (
          <div key={v.title}>
            <h3 className="mb-1.5 text-[17px] font-bold">{v.title}</h3>
            <p className="leading-relaxed text-gray-600">{v.text}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Our journey */}
    <section className="border-y border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-[1080px] px-6 py-16">
        <h2 className="mb-7 text-[28px] font-bold">Our journey</h2>
        <ol className="max-w-[760px]">
          {journey.map((j) => (
            <li key={j.title} className="flex gap-6 border-b border-gray-200 py-3.5 last:border-b-0">
              <span className="min-w-14 font-bold">{j.year}</span>
              <div>
                <h3 className="font-bold">{j.title}</h3>
                <p className="text-gray-600">{j.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* Team */}
    <section className="mx-auto max-w-[1080px] px-6 py-16">
      <h2 className="mb-7 text-[28px] font-bold">Team</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {team.map((t) => <ServiceCard key={t.title} {...t} />)}
      </div>
    </section>

    {/* Call to action */}
    <div className="border-y border-gray-200 bg-gray-50">
      <Start title="Ready to work with us?" />
    </div>
  </div>
);

export default About;
