import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SERVICE_ID = "service_hb8c5uf";
const TEMPLATE_ID = "template_uagmptg";
const PUBLIC_KEY = "T-TuI_XWw8D7W02Dj";

const serviceTypes = [
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "E-commerce Solutions",
  "SEO & Digital Marketing",
  "Cloud & DevOps",
  "Other",
];

const offices = [
  { label: "Email", value: "contact@resicode.com", href: "mailto:contact@resicode.com" },
  { label: "Phone", value: "+91 95294 68439", href: "tel:+919529468439" },
  { label: "Office", value: "Memon Colony, Nagpur, Maharashtra 440026" },
  { label: "Working hours", value: "Monday – Saturday, 10 AM – 7 PM" },
];

// Compact toast: small text, no progress bar, centered at the top
const toastOptions = {
  position: "top-center",
  autoClose: 3500,
  hideProgressBar: true,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: false,
  theme: "dark",
  style: {
    fontSize: "14px",
    fontWeight: 500,
    lineHeight: 1.4,
    minHeight: "52px",
    borderRadius: 0,
    border: "1px solid rgba(255,255,255,0.12)",
  },
};

const label =
  "mb-4 flex items-center gap-2 font-mono text-[11px] tracking-widest text-white uppercase sm:text-xs";
const accent = "font-serif italic font-normal text-brand";
const fieldLabel = "mb-2 block text-sm font-semibold text-white";
// text-base on mobile prevents iOS from zooming into the field on focus
const inputClass =
  "w-full border border-white/15 bg-[#111] px-4 py-3 text-base text-white placeholder:text-gray-600 focus:border-brand focus:outline-none focus-visible:ring-1 focus-visible:ring-brand sm:text-sm";

// SVG instead of the "↗" character, which renders as a blue emoji on some phones
const ArrowIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="square"
    aria-hidden="true"
    className="shrink-0"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const FieldError = ({ id, message }) =>
  message ? (
    <p id={id} role="alert" className="mt-2 text-sm text-red-400">
      {message}
    </p>
  ) : null;

const Contact = () => {
  const form = useRef();
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  // Clear a field's error when the visitor edits it
  const handleChange = (e) => {
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const data = new FormData(form.current);
    const err = {};

    if (!data.get("user_name").trim()) err.user_name = "Name is required";

    const email = data.get("user_email").trim();
    if (!email) err.user_email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.user_email = "Please enter a valid email";

    if (!data.get("message").trim()) err.message = "Message is required";

    return err;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (sending) return;

    const err = validate();
    if (Object.keys(err).length) {
      setErrors(err);
      // Move focus to the first field with an error
      const first = Object.keys(err)[0];
      form.current.elements[first]?.focus();
      return;
    }

    setSending(true);

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(
        () => {
          form.current.reset();
          setErrors({});
          toast.dismiss();
          toast.success("Message sent. We'll reply soon.", toastOptions);
        },
        (error) => {
          console.error("Error sending message:", error);
          toast.dismiss();
          toast.error("Message failed to send. Please try again.", toastOptions);
        }
      )
      .finally(() => setSending(false));
  };

  const errorBorder = (name) => (errors[name] ? " !border-red-400" : "");

  return (
    <main className="bg-ink">
      <ToastContainer limit={1} newestOnTop />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-6 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        {/* Left: heading and details */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className={label}>04 / Contact</p>
          <h1 className="text-4xl leading-[1.05] font-extrabold tracking-tight text-white sm:text-5xl lg:text-7xl">
            LET'S BUILD
            <br />
            SOMETHING
            <br />
            <span className={accent}>amazing.</span>
          </h1>
          <p className="mt-6 max-w-md text-base text-gray-400 sm:mt-8 sm:text-lg">
            Have an idea, a challenge, or a project in mind? Let's make it happen.
          </p>

          <div className="mt-10 grid gap-px border border-white/10 bg-white/10 sm:mt-12 sm:grid-cols-2">
            {offices.map((item) => (
              <div key={item.label} className="bg-ink p-5 sm:p-6">
                <p className="mb-2 text-sm font-bold text-white">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="text-sm break-words text-gray-400 hover:text-brand">
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm text-gray-400">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div>
          <p className={label}>Project inquiry / 01</p>
          <h2 className="mb-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
            Tell us what you're <span className={accent}>planning.</span>
          </h2>
          <p className="mb-8 text-gray-400 sm:mb-10">
            Fill in the form below, or email us directly to start a conversation.
          </p>

          <form
            ref={form}
            onSubmit={sendEmail}
            onChange={handleChange}
            noValidate
            className="grid gap-5 border border-white/10 bg-white/[0.02] p-5 sm:gap-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
              <div>
                <label htmlFor="user_name" className={fieldLabel}>Full Name *</label>
                <input
                  id="user_name"
                  name="user_name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={!!errors.user_name}
                  aria-describedby={errors.user_name ? "user_name_error" : undefined}
                  className={inputClass + errorBorder("user_name")}
                />
                <FieldError id="user_name_error" message={errors.user_name} />
              </div>
              <div>
                <label htmlFor="user_email" className={fieldLabel}>Email Address *</label>
                <input
                  id="user_email"
                  name="user_email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@example.com"
                  aria-invalid={!!errors.user_email}
                  aria-describedby={errors.user_email ? "user_email_error" : undefined}
                  className={inputClass + errorBorder("user_email")}
                />
                <FieldError id="user_email_error" message={errors.user_email} />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
              <div>
                <label htmlFor="user_phone" className={fieldLabel}>Phone Number</label>
                <input
                  id="user_phone"
                  name="user_phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+91 ..."
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="user_service" className={fieldLabel}>Service Type</label>
                <select id="user_service" name="user_service" defaultValue="" className={inputClass}>
                  <option value="">Select a service</option>
                  {serviceTypes.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="subject" className={fieldLabel}>Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What would you like to build?"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="message" className={fieldLabel}>Project Message *</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Tell us a little about your project..."
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message_error" : undefined}
                className={inputClass + " resize-y" + errorBorder("message")}
              />
              <FieldError id="message_error" message={errors.message} />
            </div>

            <div>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex w-full items-center justify-center gap-2 bg-brand px-6 py-4 text-xs font-bold tracking-wide text-black uppercase transition-colors hover:bg-[#e65c00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-300 sm:w-auto sm:py-3"
              >
                {sending ? "Sending..." : "Send message"}
                {!sending && <ArrowIcon />}
              </button>
            </div>

            <p className="text-sm text-gray-500">
              We respect your privacy. Your information is safe with us.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Contact;