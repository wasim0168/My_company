import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

const navigate = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

const services = [
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "E-commerce Solutions",
  "SEO & Digital Marketing",
  "Cloud & DevOps",
];

const headingClass = "mb-5 text-[15px] font-semibold text-white";
const textClass = "text-sm text-gray-400";
const linkClass = "text-sm text-gray-400 transition-colors hover:text-brand";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-6xl px-6">
        {/* Big CTA */}
        <div className="py-20">
          <h2 className="text-5xl font-extrabold leading-tight tracking-tight text-white md:text-7xl">
            WE BUILD WHAT YOU
            <br />
            <span className="font-serif italic font-normal text-brand">IMAGINE.</span>
          </h2>
        </div>

        <div className="grid gap-12 border-t border-white/10 py-16 md:grid-cols-4">
          {/* Logo and social */}
          <div>
            <img src={logo} alt="Resicode Solutions" className="h-14 w-auto" />
            <p className={`${textClass} mt-5 leading-relaxed`}>
              Independent digital studio.
              <br />
              Nagpur, India.
            </p>
            <div className="mt-5 flex gap-5">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className={linkClass}>
                LinkedIn ↗
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className={linkClass}>
                Instagram ↗
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h3 className={headingClass}>Navigate</h3>
            <ul className="flex flex-col gap-3">
              {navigate.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className={headingClass}>Services</h3>
            <ul className="flex flex-col gap-3">
              {services.map((service) => (
                <li key={service}>
                  <Link to="/services" className={linkClass}>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={headingClass}>Get in touch</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="mailto:contact@resicode.com" className={linkClass}>
                  contact@resicode.com
                </a>
              </li>
              <li>
                <a href="tel:+919529468439" className={linkClass}>
                  +91 95294 68439
                </a>
              </li>
              <li className={textClass}>
                Memon Colony, Nagpur,
                <br />
                Maharashtra 440026
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-gray-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Resicode Solutions.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;