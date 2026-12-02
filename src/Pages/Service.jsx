import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'web', label: 'Web' },
  { value: 'app', label: 'Mobile' },
  { value: 'uiux', label: 'Design' },
];

const services = [
  { title: 'Web Development', category: 'web', text: 'Custom, responsive web applications.', features: ['Responsive design', 'SEO optimized', 'Secure implementation'] },
  { title: 'Mobile App Development', category: 'app', text: 'iOS and Android apps.', features: ['Push notifications', 'Offline support', 'Store deployment'] },
  { title: 'UI/UX Design', category: 'uiux', text: 'Clear, user-centered interfaces.', features: ['Research', 'Prototypes', 'Design systems'] },
  { title: 'E-commerce Solutions', category: 'web', text: 'Online stores with secure payments.', features: ['Payments', 'Inventory', 'Order tracking'] },
  { title: 'SEO & Digital Marketing', category: 'web', text: 'Visibility and targeted traffic.', features: ['Keywords', 'Content', 'Performance tracking'] },
  { title: 'Cloud & DevOps', category: 'web', text: 'Reliable cloud infrastructure.', features: ['Migration', 'CI/CD', 'Monitoring'] },
];

const steps = [
  { title: 'Discovery', time: '1–2 days' },
  { title: 'Planning', time: '3–5 days' },
  { title: 'Design & Development', time: '2–4 weeks' },
  { title: 'Testing', time: '1–2 weeks' },
  { title: 'Launch', time: '3–5 days' },
  { title: 'Support', time: 'Ongoing' },
];

const Service = () => {
  const [filter, setFilter] = useState('all');
  const location = useLocation();

  // Other pages can link here with state={{ filter: 'web' }}
  useEffect(() => {
    if (location.state?.filter) setFilter(location.state.filter);
  }, [location.state]);

  const visible = filter === 'all' ? services : services.filter((s) => s.category === filter);

  return (
    <div className="bg-white text-gray-900">
      {/* Header */}
      <header className="mx-auto max-w-[760px] px-6 pb-10 pt-[72px]">
        <h1 className="mb-3 text-[32px] font-bold leading-tight md:text-[40px]">Our Services</h1>
        <p className="text-lg leading-relaxed text-gray-600">
          Web, mobile and design services for growing businesses.
        </p>
      </header>

      {/* Filter + cards */}
      <section className="mx-auto max-w-[1080px] px-6 pb-14">
        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={`min-h-11 rounded-md border px-[18px] ${
                filter === f.value
                  ? 'border-gray-900 bg-gray-900 text-white'
                  : 'border-gray-300 bg-white text-gray-900 hover:border-indigo-600'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {visible.map((s) => (
            <article key={s.title} className="rounded-lg border border-gray-200 bg-white p-5">
              <h3 className="mb-2 text-[17px] font-bold">{s.title}</h3>
              <p className="mb-2.5 leading-relaxed text-gray-600">{s.text}</p>
              <p className="text-sm leading-relaxed text-gray-600">{s.features.join(' · ')}</p>
            </article>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className="border-y border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-[1080px] px-6 py-16">
          <h2 className="mb-7 text-[28px] font-bold">How we work</h2>
          <ol className="max-w-[760px]">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="flex justify-between gap-4 border-b border-gray-200 py-3.5 last:border-b-0"
              >
                <span className="font-bold">{i + 1} {s.title}</span>
                <span className="whitespace-nowrap text-gray-600">{s.time}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-[640px] px-6 py-16 text-center">
        <h2 className="mb-3 text-[28px] font-bold">Have a project in mind?</h2>
        <Link
          to="/contact"
          className="mt-3 inline-block rounded-md bg-indigo-600 px-5 py-3 text-[15px] font-semibold text-white hover:bg-indigo-800"
        >
          Contact us
        </Link>
      </section>
    </div>
  );
};

export default Service;
