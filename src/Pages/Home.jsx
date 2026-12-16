import { useState } from "react";
// import Button from "../Components/Button";
import Button from "../components/Button";
// import HeroScene from "../Components/HeroScence";
import { SquareCode, Smartphone, Layers, ShoppingBag, TrendingUp } from "lucide-react"
// import LogoScence from "../Components/LogoScence"
// import logo from "../assets/images/logo.png"
import { services } from "../data/services";
import { projects } from "../data/projects";
import LogoScene from "../Components/LogoScence";


const metrics = [
  "Projects delivered",
  "Clients served",
  "Years of experience",
  "Client satisfaction",
];

const workflow = [
  { step: "01", icon: SquareCode, title: "Discover", text: "Understand your goals, audience, and constraints." },
  { step: "02", icon: Smartphone, title: "Strategize", text: "Agree on priorities, scope, and a realistic roadmap." },
  { step: "03", icon: Layers, title: "Design", text: "Prototype the experience and refine it with feedback." },
  { step: "04", icon: ShoppingBag, title: "Develop", text: "Build the product with a maintainable foundation." },
  { step: "05", icon: TrendingUp, title: "Launch", text: "Prepare, deploy, and verify the release." },
];

const tools = ["React", "Next.js", "TypeScript", "Node.js", "Flutter", "PostgreSQL", "Docker", "Figma"];

const container = "mx-auto max-w-6xl px-6";
const label = "mb-4 flex items-center gap-2 font-mono text-xs tracking-widest text-white uppercase before:h-1.5 before:w-1.5 before:bg-brand";
const heading = "text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl";
const accent = "font-serif italic font-normal text-brand";

function Home() {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i === 0 ? projects.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === projects.length - 1 ? 0 : i + 1));

  return (
    <main>
      {/* 1. Hero */}
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-ink pt-16 pb-12">
        <div className={`${container} grid items-center gap-8 md:grid-cols-2`}>
          {/* LEFT */}
          <div className="min-w-0">
            <div className="mb-8 inline-block border border-white/15 px-4 py-2 font-mono text-[11px] tracking-widest text-gray-400 uppercase">
              Independent digital studio / Nagpur, India
            </div>

            <h1 className="text-5xl leading-[1.02] font-extrabold tracking-tight text-white md:text-7xl">
              WE BUILD
              <br />
              WHAT YOU
              <br />
              <span className="text-brand">IMAGINE.</span>
            </h1>

            <p className="mt-8 max-w-md text-lg text-gray-400">
              Turning ambitious ideas into powerful digital experiences.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button to="/contact" arrow>Start a project</Button>
              <Button to="/services" variant="outline" arrow>Explore our work</Button>
            </div>
          </div>

          {/* RIGHT: logo */}
          <div className="w-full min-w-0">
            <LogoScene height={420} />
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className={`${container} mt-12 flex justify-between border-t border-white/10 pt-4 font-mono text-[11px] tracking-widest text-gray-500 uppercase`}
        >
          <span className="text-brand">↓ Scroll to explore</span>
          <span className="hidden md:inline">Digital architecture / Est. 2024</span>
          <span className="hidden md:inline">21.15° N 79.09° E</span>
        </div>
      </section>
      {/* 2. Studio metrics */}
      <section className="border-t border-white/10 bg-[#111] py-14">
        <div className={container}>
          <div className="mb-6 flex justify-between font-mono text-xs tracking-widest text-white uppercase">
            <span>00 / Studio metrics</span>
            <span className="text-gray-500 normal-case tracking-normal">Verified figures pending</span>
          </div>
          <div className="grid grid-cols-2 gap-px border-y border-white/10 bg-white/10 md:grid-cols-4">
            {metrics.map((item) => (
              <div key={item} className="bg-[#111] p-8">
                <div className="mb-6 h-1 w-10 bg-brand" />
                <p className="text-sm text-gray-400">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What we do */}
      <section className="py-24">
        <div className={container}>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className={label}>01 / Disciplines</p>
              <h2 className={heading}>
                What we <span className={accent}>do.</span>
              </h2>
            </div>
            <Button to="/services" variant="outline" arrow>All services</Button>
          </div>

          <ul className="border-y border-white/10">
            {services.map((service) => (
              <li key={service.id} className="group border-b border-white/10 last:border-b-0">
                <a
                  href="/services"
                  className="grid items-center gap-6 py-8 transition-colors hover:bg-white/5 md:grid-cols-[80px_1fr_1fr_40px] md:px-4"
                >
                  <span className="font-serif text-2xl text-brand">{service.number}</span>
                  <span className="text-2xl font-bold text-white md:text-4xl">{service.title}</span>
                  <span className="text-sm text-gray-400">{service.description}</span>
                  <span className="hidden text-right text-white transition-transform group-hover:translate-x-1 md:block">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Selected work (carousel) */}
      <section className="border-t border-white/10 bg-[#111] py-24">
        <div className={container}>
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className={label}>02 / Selected work</p>
              <h2 className={heading}>
                A few things <span className={accent}>we've made.</span>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                aria-label="Previous project"
                className="border border-white/20 px-4 py-2 text-white transition-colors hover:border-brand"
              >
                ←
              </button>
              <span className="font-mono text-sm text-white">
                {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
              <button
                onClick={next}
                aria-label="Next project"
                className="bg-brand px-4 py-2 text-black transition-colors hover:bg-[#e65c00]"
              >
                →
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <div
              className="flex gap-6 transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${index * (100 / 2 + 3)}%)` }}
            >
              {projects.map((project) => (
                <a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} website`}
                  className="group flex w-full shrink-0 flex-col border border-white/10 bg-ink transition-colors duration-300 hover:border-brand md:w-[calc(50%-12px)]"
                >
                  {/* Screenshot, clean with no text on top */}
                  {/* Screenshot - clean with no text on top */}
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0a] p-2">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 bg-black/70 px-2.5 py-1 font-mono text-xs text-white backdrop-blur-sm">
                      {String(project.id).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Info bar */}
                  <div className="flex items-end justify-between gap-4 p-5 md:p-6">
                    <div className="min-w-0">
                      <p className="mb-1 font-mono text-[11px] tracking-widest text-gray-400 uppercase">
                        {project.category}
                      </p>
                      <h3 className="truncate text-xl font-bold text-white md:text-2xl">
                        {project.title}
                      </h3>
                    </div>
                    <span className="shrink-0 border border-white/20 px-3 py-2 text-white transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-black">
                      ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Resicode */}
      <section className="py-24">
        <div className={`${container} grid gap-12 md:grid-cols-2`}>
          <div>
            <p className={label}>03 / Why Resicode</p>
            <h2 className="text-4xl leading-tight font-extrabold tracking-tight text-white md:text-6xl">
              WE DON'T JUST BUILD WEBSITES.
            </h2>
            <p className="mt-6 font-serif text-3xl italic text-brand md:text-4xl">
              WE BUILD WHAT'S NEXT.
            </p>
          </div>
          <div className="self-end">
            <p className="text-lg leading-relaxed text-gray-400">
              Resicode is an independent digital studio where creative thinking meets engineering.
              From Nagpur, India, we design and develop useful digital products that help businesses grow.
            </p>
            <a href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand underline underline-offset-4">
              Meet Resicode ↗
            </a>
          </div>
        </div>
      </section>

      {/* 6. Workflow */}
      <section className="border-t border-white/10 bg-[#111] py-24">
        <div className={container}>
          <p className={label}>04 / Our workflow</p>
          <h2 className={`${heading} mb-16`}>
            From first thought to <span className={accent}>first release.</span>
          </h2>

          <div className="grid gap-10 border-t-2 border-brand pt-10 md:grid-cols-5">
            {workflow.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step}>
                  <p className="mb-4 font-mono text-xs text-brand">{item.step}</p>
                  <Icon className="mb-4 h-7 w-7 text-brand" strokeWidth={1.5} />
                  <h3 className="mb-3 text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-400">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Tools */}
      <section className="py-24">
        <div className={container}>
          <p className={label}>05 / Tools</p>
          <h2 className={`${heading} mb-12`}>
            Tools of <span className={accent}>the trade.</span>
          </h2>
          <ul className="flex flex-wrap gap-3">
            {tools.map((tool) => (
              <li key={tool} className="border border-white/15 px-5 py-3 text-lg font-semibold text-white">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Testimonials (placeholder until verified) */}
      <section className="border-t border-white/10 bg-[#111] py-24">
        <div className={`${container} grid gap-12 md:grid-cols-2`}>
          <div>
            <p className={label}>06 / Client testimonials</p>
            <h2 className={heading}>
              In their <span className={accent}>own words.</span>
            </h2>
          </div>
          <div className="self-end border-l-2 border-brand bg-ink p-8">
            <p className="text-2xl text-brand">“</p>
            <p className="mt-2 text-gray-400">Verified client testimonials will appear here.</p>
          </div>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="border-t border-white/10 bg-ink py-32">
        <div className={container}>
          <p className={label}>Next move / Yours</p>
          <h2 className="mb-10 text-5xl leading-tight font-extrabold tracking-tight text-white md:text-7xl">
            HAVE SOMETHING BIG
            <br />
            IN MIND?
          </h2>
          <Button to="/contact" arrow>Let's talk</Button>
        </div>
      </section>
    </main>
  );
}

export default Home;