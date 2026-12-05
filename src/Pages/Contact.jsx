import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import ServiceCard from '../Components/ServiceCard';

const SERVICE_ID = 'service_hb8c5uf';
const TEMPLATE_ID = 'template_uagmptg';
const PUBLIC_KEY = 'T-TuI_XWw8D7W02Dj';

const serviceTypes = [
  'Web Development',
  'Mobile App Development',
  'UI/UX Design',
  'Digital Marketing',
  'Consulting',
  'Other',
];

const inputClass =
  'mb-0 min-h-11 w-full rounded-md border border-gray-500 bg-white px-3 py-2.5 leading-[1.2] text-gray-900 focus:outline-2 focus:outline-indigo-600';
const labelClass = 'mb-1.5 block text-sm font-semibold leading-[1.2]';

const FieldError = ({ message }) =>
  message ? <p className="mb-4 mt-1 text-sm leading-tight text-red-700">{message}</p> : <div className="mb-4" />;

const Contact = () => {
  const form = useRef();
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  // Clear a field's error and the old message when the visitor edits the form
  const handleChange = (e) => {
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
    if (status.text) setStatus({ type: '', text: '' });
  };

  const validate = () => {
    const data = new FormData(form.current);
    const err = {};
    if (!data.get('user_name').trim()) err.user_name = 'Name is required';
    const email = data.get('user_email').trim();
    if (!email) err.user_email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.user_email = 'Please enter a valid email';
    if (!data.get('message').trim()) err.message = 'Message is required';
    return err;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length) {
      setErrors(err);
      return;
    }
    setSending(true);
    setStatus({ type: '', text: '' });

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(
        () => {
          form.current.reset();
          setStatus({ type: 'ok', text: 'Message sent successfully! We will reply within 24 hours.' });
        },
        (error) => {
          console.error('Error sending message:', error);
          setStatus({ type: 'error', text: 'Failed to send message. Please try again.' });
        }
      )
      .finally(() => setSending(false));
  };

  return (
    <div className="bg-white text-gray-900">
      <header className="mx-auto max-w-[760px] px-6 pb-10 pt-[72px]">
        <h1 className="mb-3 text-[32px] font-bold leading-tight md:text-[40px]">Contact us</h1>
        <p className="text-lg leading-relaxed text-gray-600">
          Tell us about your project. We reply within 24 hours.
        </p>
      </header>

      <section className="mx-auto max-w-[1080px] px-6 pb-[72px]">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          {/* Contact details */}
          <div className="flex flex-col gap-4">
            <ServiceCard title="Email">
              <a href="mailto:contact@resicode.com" className="text-gray-900 hover:text-indigo-600">contact@resicode.com</a>
            </ServiceCard>
            <ServiceCard title="Phone">
              <a href="tel:+919529468439" className="text-gray-900 hover:text-indigo-600">+91 9529468439</a>
            </ServiceCard>
            <ServiceCard title="Office" text="Memon Colony, Nagpur, Maharashtra 440026" />
            <ServiceCard title="Working hours" text="Mon – Sat, 10:00 AM – 7:00 PM" />
          </div>

          {/* Form */}
          <form ref={form} onSubmit={sendEmail} onChange={handleChange} noValidate className="rounded-lg border border-gray-200 bg-white p-7">
            <h2 className="mb-5 text-[22px] font-bold leading-[1.2]">Send us a message</h2>

            <label htmlFor="user_name" className={labelClass}>Full name *</label>
            <input id="user_name" name="user_name" type="text" placeholder="Your full name" className={inputClass} />
            <FieldError message={errors.user_name} />

            <label htmlFor="user_email" className={labelClass}>Email address *</label>
            <input id="user_email" name="user_email" type="email" placeholder="you@example.com" className={inputClass} />
            <FieldError message={errors.user_email} />

            <label htmlFor="user_phone" className={labelClass}>Phone number</label>
            <input id="user_phone" name="user_phone" type="tel" placeholder="+91" className={inputClass} />
            <div className="mb-4" />

            <label htmlFor="service_type" className={labelClass}>Service type</label>
            <select id="service_type" name="service_type" defaultValue="" className={inputClass}>
              <option value="">Select a service</option>
              {serviceTypes.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <div className="mb-4" />

            <label htmlFor="subject" className={labelClass}>Subject</label>
            <input id="subject" name="subject" type="text" placeholder="Project inquiry" className={inputClass} />
            <div className="mb-4" />

            <label htmlFor="message" className={labelClass}>Message *</label>
            <textarea id="message" name="message" rows="5" placeholder="Tell us about your project" className={inputClass} />
            <FieldError message={errors.message} />

            <button
              type="submit"
              disabled={sending}
              className="min-h-11 rounded-md bg-indigo-600 px-5 py-3 text-[15px] font-semibold text-white hover:bg-indigo-800 disabled:bg-gray-400"
            >
              {sending ? 'Sending...' : 'Send message'}
            </button>

            {status.text && (
              <p
                role={status.type === 'error' ? 'alert' : 'status'}
                className={`mt-4 text-sm font-semibold ${status.type === 'error' ? 'text-red-700' : 'text-green-700'}`}
              >
                {status.text}
              </p>
            )}
            <p className="mt-3 text-sm text-gray-600">We respect your privacy. Your information is safe with us.</p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
