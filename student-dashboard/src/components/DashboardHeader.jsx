import PropTypes from "prop-types";

export default function DashboardHeader({ title, tagline, navLinks }) {
  return (
    <header className="dashboardHeader">
      <div>
        <h1>{title}</h1>
        <p>{tagline}</p>
      </div>

      <nav className="dashboardNav">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  navLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    }),
  ).isRequired,
};