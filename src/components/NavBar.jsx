import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Articles', to: '/articles' },
];

const navLinkClasses = ({ isActive }) =>
  `rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] transition ${
    isActive
      ? 'bg-zinc-900 text-zinc-50'
      : 'text-zinc-500 hover:text-zinc-900'
  }`;

const NavBar = () => {
  return (
    <header className="border-y-2 border-zinc-900 bg-zinc-100">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <img
            src={logo}
            alt="MJ Lifting Club logo"
            className="h-12 w-12 rounded-full object-cover border-2 border-zinc-900"
          />
        </div>

        <nav className="flex items-center gap-3">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={navLinkClasses}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default NavBar;