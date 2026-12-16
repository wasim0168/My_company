import { useState } from "react";
import Button from "../components/Button";
import { roles } from "../data/roles";
import images from "../assets/images/images.jpg"

const values = [
  { title: "Innovation", text: "We explore better ways to solve the problem, not just newer tools to build with." },
  { title: "Quality", text: "We care about the details you see and the engineering you don't." },
  { title: "Collaboration", text: "We work with you directly and make decisions together." },
  { title: "Reliability", text: "We communicate clearly and build with long-term maintenance in mind." },
];

const container = "mx-auto max-w-6xl px-6";
const label =
  "mb-4 flex items-center gap-2 font-mono text-xs tracking-widest text-white uppercase before:h-1.5 before:w-1.5 before:bg-brand";
const heading = "text-5xl font-extrabold leading-[1.02] tracking-tight text-white md:text-7xl";
const accent = "font-serif italic font-normal text-brand";
const fieldClass =
  "w-full border border-white/15 bg-[#111] px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-brand focus:outline-none";

// Application preview modal (prototype: nothing is sent)
function ApplicationModal({ role, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-6" onClick={onClose}>
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto border border-white/15 bg-ink p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-white"
        >
          ×
        </button>

        <p className={label}>Application preview</p>
        <h3 className="mb-2 text-3xl font-extrabold text-white">Apply for {role.title}</h3>
        <p className="mb-8 text-sm text-gray-500">This is a sample application, not an active vacancy.</p>

        {submitted ? (
          <div className="border border-brand/50 p-6">
            <p className="font-semibold text-white">Preview complete.</p>
            <p className="mt-2 text-sm text-gray-400">
              This prototype doesn't send applications. Your details and résumé are not sent or stored.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-white">Full Name</label>
                <input className={fieldClass} placeholder="Your name" required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-white">Email Address</label>
                <input type="email" className={fieldClass} placeholder="you@example.com" required />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-white">Phone Number</label>
                <input type="tel" className={fieldClass} placeholder="+91 ..." />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-white">Position</label>
                <select className={fieldClass} defaultValue={role.title}>
                  {roles.map((r) => (
                    <option key={r.id} value={r.title}>{r.title}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-white">
                Résumé <span className="font-normal text-gray-500">(PDF, DOC, DOCX, up to 5 MB)</span>
              </label>
              <input type="file" accept=".pdf,.doc,.docx" className={`${fieldClass} file:mr-4 file:border-0 file:bg-white/10 file:px-3 file:py-2 file:text-white`} />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-white">Short Introduction</label>
              <textarea rows={4} className={fieldClass} placeholder="Tell us a little about yourself..." />
            </div>

            <div>
              <button type="submit" className="inline-flex items-center gap-2 bg-brand px-6 py-3 text-[12px] font-bold tracking-wide text-black uppercase hover:bg-[#e65c00]">
                Preview application ↗
              </button>
            </div>

            <p className="text-xs text-gray-500">Prototype only. Your details and résumé are not sent or stored.</p>
          </form>
        )}
      </div>
    </div>
  );
}

function Careers() {
  const [selectedRole, setSelectedRole] = useState(null);

  return (
    <main>
      {/* 1. Hero */}
      <section
        className="relative overflow-hidden border-b border-white/10 bg-ink bg-cover bg-center py-40"
        style={{ backgroundImage: `url(${images})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className={`${container} relative`}>
          <p className={label}>03 / Careers</p>
          <h1 className="text-5xl leading-[1.02] font-extrabold tracking-tight text-white md:text-7xl">
            BUILD YOUR
            <br />
            FUTURE <span className={accent}>with</span>
            <br />
            <span className={accent}>RESICODE.</span>
          </h1>
          <p className="mt-8 max-w-md text-lg text-gray-300">
            Join a team building the next generation of digital experiences.
          </p>
        </div>
      </section>

      {/* 2. Role explorer */}
      <section className="py-32">
        <div className={container}>
          <div className="mb-14">
            <p className={label}>Role explorer</p>
            <h2 className={heading}>
              Find where <span className={accent}>you fit.</span>
            </h2>
          </div>

          <ul className="border-t border-white/10">
            {roles.map((role, i) => (
              <li
                key={role.id}
                className="grid items-center gap-6 border-b border-white/10 py-8 md:grid-cols-[60px_1fr_180px_180px_100px]"
              >
                <span className="font-mono text-xs text-brand">0{i + 1}</span>

                <div>
                  <h3 className="text-2xl font-extrabold text-white md:text-4xl">{role.title}</h3>
                  <p className="mt-2 text-sm text-gray-400">{role.description}</p>
                  <p className="mt-2 text-xs text-gray-500">{role.tags?.join(" · ")}</p>
                </div>

                <div className="text-sm">
                  <p className="font-semibold text-white">Location</p>
                  <p className="text-gray-400">To be confirmed</p>
                </div>

                <div className="text-sm">
                  <p className="font-semibold text-white">Employment type</p>
                  <p className="text-gray-400">To be confirmed</p>
                </div>

                <button
                  onClick={() => setSelectedRole(role)}
                  className="justify-self-start text-sm font-semibold text-brand hover:underline md:justify-self-end"
                >
                  Apply ↗
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Culture */}
      <section className="border-t border-white/10 bg-[#111] py-32">
        <div className={`${container} grid gap-16 md:grid-cols-2`}>
          <div>
            <p className={label}>Culture</p>
            <h2 className={heading}>
              Make good <br />
              work.
              <br />
              <span className={accent}>Keep learning.</span>
            </h2>
            <p className="mt-8 max-w-md text-lg text-gray-400">
              We want teammates to ask questions, share what they know, and care about the people
              using what they build.
            </p>
            <img
              src={images}
              alt="Resicode office"
              className="mt-12 aspect-[4/3] w-full object-cover grayscale"
            />
          </div>

          <div className="self-end">
            <p className="mb-6 text-sm font-bold tracking-widest text-white uppercase">What we value</p>
            <ul className="border-t border-white/10">
              {values.map((v, i) => (
                <li key={v.title} className="border-b border-white/10 py-6">
                  <p className="mb-2 font-mono text-xs text-brand">0{i + 1}</p>
                  <h3 className="mb-2 text-3xl font-extrabold text-white">{v.title}</h3>
                  <p className="text-sm text-gray-400">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. How to apply */}
      <section className="border-t border-white/10 bg-ink py-32">
        <div className={`${container} grid gap-12 md:grid-cols-2`}>
          <div>
            <p className={label}>How to apply</p>
            <h2 className={heading}>
              Start with <br />
              <span className={accent}>an introduction.</span>
            </h2>
          </div>
          <div className="self-end">
            <p className="text-lg leading-relaxed text-gray-400">
              Choose a role that matches your interests, then preview the application with your
              details and résumé. This prototype doesn't send applications.
            </p>
            <div className="mt-10">
              <p className="mb-4 font-bold text-white">Don't see your role?</p>
              <Button to="/contact" variant="outline" arrow>Introduce yourself</Button>
            </div>
          </div>
        </div>
      </section>

      {selectedRole && (
        <ApplicationModal role={selectedRole} onClose={() => setSelectedRole(null)} />
      )}
    </main>
  );
}

export default Careers;