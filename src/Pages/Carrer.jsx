import React from 'react';
import ServiceCard from '../Components/ServiceCard';

const EMAIL = 'contact@resicode.com';

const positions = [
  { title: 'Full-stack Developer', text: 'Build scalable web applications and backend systems.' },
  { title: 'Mobile App Developer', text: 'Create iOS and Android apps with a focus on quality.' },
  { title: 'UI/UX Designer', text: 'Design clear, user-centered interfaces and prototypes.' },
  { title: 'E-commerce Developer', text: 'Build online stores with secure payments and inventory.' },
  { title: 'SEO & Marketing Executive', text: 'Improve visibility and track performance for clients.' },
  { title: 'Cloud & DevOps Engineer', text: 'Manage reliable infrastructure, CI/CD and monitoring.' },
];

const values = [
  { title: 'Innovation', text: 'We stay current with technology trends.' },
  { title: 'Quality', text: 'Excellence is our standard in every project.' },
  { title: 'Collaboration', text: 'We work closely with you to understand your needs.' },
  { title: 'Reliability', text: 'Consistent delivery and ongoing support.' },
];

const steps = [
  { title: 'Send your resume', text: 'Email your resume and the role you want.' },
  { title: 'Introduction', text: 'A short conversation about your skills.' },
  { title: 'Join the team', text: 'Offer, onboarding and your first project.' },
];

const CareersPage = () => (
  <div className="bg-white text-gray-900">
    {/* Header */}
    <header className="mx-auto max-w-[760px] px-6 pb-10 pt-[72px]">
      <h1 className="mb-3 text-[32px] font-bold leading-tight md:text-[40px]">Careers at Resicode</h1>
      <p className="text-lg leading-relaxed text-gray-600">
        Join a growing team building web, mobile and e-commerce products for businesses. See the
        roles we are hiring for and send us your resume.
      </p>
    </header>

    {/* Open positions */}
    <section className="border-y border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-[1080px] px-6 py-16">
        <h2 className="mb-7 text-[28px] font-bold">Open positions</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {positions.map((p) => <ServiceCard key={p.title} {...p} />)}
        </div>
      </div>
    </section>

    {/* What we value */}
    <section className="mx-auto max-w-[1080px] px-6 py-16">
      <h2 className="mb-7 text-[28px] font-bold">What we value</h2>
      <div className="grid gap-5 md:grid-cols-4">
        {values.map((v) => (
          <div key={v.title}>
            <h3 className="mb-1.5 text-[17px] font-bold">{v.title}</h3>
            <p className="leading-relaxed text-gray-600">{v.text}</p>
          </div>
        ))}
      </div>
    </section>

    {/* How to apply */}
    <section className="border-y border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-[1080px] px-6 py-16">
        <h2 className="mb-7 text-[28px] font-bold">How to apply</h2>
        <ol className="grid gap-5 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title}>
              <div className="mb-1.5 text-[13px] font-semibold text-indigo-600">{i + 1}</div>
              <h3 className="mb-1.5 text-[17px] font-bold">{s.title}</h3>
              <p className="leading-relaxed text-gray-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* Don't see your role */}
    <section className="mx-auto max-w-[640px] px-6 py-16 text-center">
      <h2 className="mb-3 text-[28px] font-bold">Don&apos;t see your role?</h2>
      <p className="mb-6 text-gray-600">
        Write to <a href={`mailto:${EMAIL}`} className="text-gray-900 underline hover:text-indigo-600">{EMAIL}</a> and tell us how you can help.
      </p>
      <a
        href={`mailto:${EMAIL}?subject=Job%20application`}
        className="inline-block rounded-md bg-indigo-600 px-5 py-3 text-[15px] font-semibold text-white hover:bg-indigo-800"
      >
        Send your resume
      </a>
    </section>
  </div>
);

export default CareersPage;
