import team from "../data/team"
import Button from "../components/Button";

import images from "../assets/images/images.jpg"

const principles = [
  {
    title: "Innovation",
    text: "We explore better ways to solve the problem, not just newer tools to build with.",
  },
  {
    title: "Quality",
    text: "We care about the details you see and the engineering you don't.",
  },
  {
    title: "Collaboration",
    text: "We work with you directly and make decisions together.",
  },
  {
    title: "Reliability",
    text: "We communicate clearly and build with long-term maintenance in mind.",
  },
];

// Year for "Foundation" is inferred from the story text (founded 2024)
const timeline = [
  { year: "2024", title: "Foundation" },
  { year: "2025", title: "First Breakthrough" },
  { year: "2025", title: "Expansion" },
  { year: "2026", title: "Innovation" },
];




const container = "mx-auto max-w-6xl px-6";
const label =
  "mb-4 flex items-center gap-2 font-mono text-xs tracking-widest text-white uppercase before:h-1.5 before:w-1.5 before:bg-brand";
const heading = "text-5xl font-extrabold leading-[1.02] tracking-tight text-white md:text-7xl";
const accent = "font-serif italic font-normal text-brand";

function About() {
  return (
    <main>
      {/* 1. About the studio (photo background) */}
      {/* 1. About the studio (photo background) */}
<section
  className="relative overflow-hidden bg-ink bg-cover bg-right py-40"
  style={{ backgroundImage: `url(${images})` }}
>
  {/* Dark overlay so the text stays readable */}
  <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />

  <div className="relative mx-auto max-w-6xl px-6">
    <p className="mb-4 flex items-center gap-2 font-mono text-xs tracking-widest text-white uppercase before:h-1.5 before:w-1.5 before:bg-brand">
      02 / About the studio
    </p>
    <h1 className="text-5xl leading-[0.95] font-extrabold tracking-tight text-gray-300 md:text-7xl">
      BUILT ON IDEAS.
    </h1>
    <h2 className="mt-2 font-serif text-5xl leading-[1.05] italic text-brand md:text-7xl">
      POWERED BY
      <br />
      INNOVATION.
    </h2>
    <p className="mt-10 max-w-md text-lg leading-relaxed text-gray-400">
      Resicode Solutions is an independent studio working across design, engineering, and
      technology.
    </p>
  </div>
</section>
{/* our story */}
 <section className="bg-ink py-32">
        <div className={`${container} grid gap-12 md:grid-cols-2`}>
          <div>
            <p className={label}>Our story</p>
            <h1 className={heading}>
              Making
              <br />
              technology
              <br />
              <span className={accent}>easier.</span>
            </h1>
          </div>
          <div className="self-end">
            <p className="text-lg leading-relaxed text-gray-300">
              Resicode was founded in 2024 with a simple goal: make technology easier for businesses.
              We bring design and development together so businesses can go from an idea to a
              product without having to coordinate separate teams.
            </p>
          </div>
        </div>
      </section>
      {/* 3. Four principles */}
      <section className="border-t border-white/10 bg-[#111] py-32">
        <div className={`${container} grid gap-16 md:grid-cols-2`}>
          <div>
            <p className={label}>Our philosophy</p>
            <h2 className={heading}>
              Four principles.
              <br />
              <span className={accent}>One practice.</span>
            </h2>
          </div>

          <ul className="border-t border-white/10">
            {principles.map((item, i) => (
              <li key={item.title} className="border-b border-white/10 py-8">
                <p className="mb-2 font-mono text-xs text-brand">0{i + 1}</p>
                <h3 className="mb-3 text-3xl font-extrabold text-white md:text-4xl">{item.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Timeline */}
      <section className="bg-ink py-32">
        <div className={`${container} grid gap-16 md:grid-cols-2`}>
          <div>
            <h2 className={heading}>
              How we <span className={accent}>got here.</span>
            </h2>
          </div>

          <ol className="relative border-l border-brand pl-10">
            {timeline.map((step) => (
              <li key={step.title} className="relative mb-12 last:mb-0">
                <span className="absolute -left-[45px] top-2 h-2 w-2 bg-brand" />
                <p className="mb-2 font-mono text-xs text-brand">{step.year}</p>
                <h3 className="text-3xl font-extrabold text-white md:text-5xl">{step.title}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Team */}
      <section className="border-t border-white/10 bg-[#111] py-32">
        <div className={container}>
          <p className={label}>Our team</p>
          <h2 className={`${heading} mb-16`}>
            The people <span className={accent}>behind Resicode.</span>
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {team.map((member) => (
              <article key={member.name}>
                <div className="mb-6 flex aspect-[4/5] items-end justify-end border border-white/10 bg-ink p-6">
                  <span className="text-7xl font-extrabold text-brand">{member.initials}</span>
                </div>
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="mt-2 text-sm text-gray-400">{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="border-t border-white/10 bg-ink py-32">
        <div className={container}>
          <p className={label}>Next move / Yours</p>
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <h2 className="text-5xl leading-tight font-extrabold tracking-tight text-white md:text-7xl">
              HAVE SOMETHING BIG
              <br />
              IN MIND?
            </h2>
            <Button to="/contact" arrow>Let's talk</Button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;