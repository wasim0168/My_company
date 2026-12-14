import { Link } from "react-router-dom";

const variants = {
  primary:
    "bg-brand text-black hover:bg-[#e65c00]",
  outline:
    "border border-white/30 text-white hover:border-brand hover:text-brand",
};

function Button({ children, variant = "primary", to, href, onClick, arrow = false, className = "", type = "button" }) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 text-[12px] font-bold uppercase tracking-wide transition-colors";
  const classes = `${base} ${variants[variant]} ${className}`;

  const content = (
    <>
      {children}
      {arrow && <span aria-hidden="true">↗</span>}
    </>
  );

  // Internal page link (uses react-router)
  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  // External link
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  // Normal button (for forms and actions)
  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}

export default Button;